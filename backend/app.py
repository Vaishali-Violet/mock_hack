from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
import shutil
import uuid
import os
from csv_processor import process_csv_in_chunks, detect_pii_in_file

app = FastAPI(title="PII Masking API", version="1.0.0")

# CORS configuration for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Directory configuration
UPLOAD_DIR = "temp/uploads"
OUTPUT_DIR = "temp/outputs"

os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(OUTPUT_DIR, exist_ok=True)


@app.get("/")
async def root():
    return {"message": "PII Masking API is running", "version": "1.0.0"}


@app.post("/analyze")
async def analyze_csv(file: UploadFile = File(...)):
    """
    Analyze file to get row count before processing.
    """
    if not file.filename.endswith(('.csv', '.txt')):
        raise HTTPException(status_code=400, detail="Only CSV and TXT files are supported")
        
    file_id = str(uuid.uuid4())
    input_path = f"{UPLOAD_DIR}/{file_id}_{file.filename}"
    
    with open(input_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    try:
        # Get exact row count using Pandas
        import pandas as pd
        df = pd.read_csv(input_path)
        row_count = len(df)
        
        return {
            "rowCount": row_count,
            "fileId": file_id,
            "tempPath": input_path
        }
    except Exception as e:
        if os.path.exists(input_path):
            os.remove(input_path)
        raise HTTPException(status_code=500, detail=f"Error analyzing file: {str(e)}")


from fastapi import Form, Body
from typing import List, Optional

@app.post("/mask-split")
async def mask_split(
    file_id: str = Body(...), 
    chunk_size: int = Body(...),
    original_filename: str = Body(...),
    masked_types: Optional[List[str]] = Body(None),
    processing_mode: str = Body('mask')
):
    """
    Process a previously uploaded (analyzed) file in chunks and return separate files.
    """
    input_path = f"{UPLOAD_DIR}/{file_id}_{original_filename}"
    
    if not os.path.exists(input_path):
        raise HTTPException(status_code=404, detail="File session expired or invalid")
        
    try:
        from csv_processor import process_csv_split
        
        # Process and split
        split_files, merged_file = process_csv_split(input_path, OUTPUT_DIR, file_id, chunk_size, masked_types, processing_mode, original_filename)
        
        return {
            "success": True,
            "mode": "split",
            "files": split_files,
            "mergedFile": merged_file,
            "totalChunks": len(split_files),
            "detections": [],
            "analysisSkipped": True,
            "fileName": original_filename,
            "fileSize": os.path.getsize(input_path) if os.path.exists(input_path) else 0
        }
        
    except Exception as e:
        import traceback
        with open("server_error.log", "w") as log:
            log.write(str(e))
            log.write("\n")
            log.write(traceback.format_exc())
            
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        # Cleanup input
        if os.path.exists(input_path):
            os.remove(input_path)

@app.post("/mask")
async def mask_csv(
    file: UploadFile = File(...),
    masked_types: Optional[str] = Form(None),
    processing_mode: str = Form('mask')
):
    """
    Legacy/Simple endpoint: Upload a CSV file and mask all PII data into one file.
    """
    # Validate file type
    if not file.filename.endswith(('.csv', '.txt')):
        raise HTTPException(status_code=400, detail="Only CSV and TXT files are supported")
    
    # Generate unique file paths
    file_id = str(uuid.uuid4())
    input_path = f"{UPLOAD_DIR}/{file_id}_{file.filename}"
    output_filename = f"masked_{file_id}_{file.filename}"
    output_path = f"{OUTPUT_DIR}/{output_filename}"
    
    # ... rest of existing logic ...
    try:
        # Save uploaded file
        with open(input_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Get file size
        file_size = os.path.getsize(input_path)
        
        # Parse masked_types if provided
        masked_types_list = masked_types.split(",") if masked_types else None

        # Detect PII before masking
        detections = detect_pii_in_file(input_path, masked_types_list)
        
        # Process and mask the CSV
        process_csv_in_chunks(input_path, output_path, masked_types=masked_types_list, processing_mode=processing_mode, original_filename=file.filename)
        
        return {
            "success": True,
            "mode": "single",
            "fileName": file.filename,
            "fileSize": file_size,
            "detections": detections,
            "maskedFile": output_filename,
            "totalDetections": len(detections)
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing file: {str(e)}")
    
    finally:
        # Clean up input file
        if os.path.exists(input_path):
            os.remove(input_path)


@app.get("/download/{filename}")
async def download_file(filename: str):
    """Download a masked file"""
    file_path = f"{OUTPUT_DIR}/{filename}"
    
    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="File not found")
    
    return FileResponse(
        path=file_path,
        filename=filename,
        media_type="text/csv"
    )


@app.delete("/cleanup/{filename}")
async def cleanup_file(filename: str):
    """Delete a masked file after download"""
    file_path = f"{OUTPUT_DIR}/{filename}"
    
    if os.path.exists(file_path):
        os.remove(file_path)
        return {"success": True, "message": "File deleted"}
    
    return {"success": False, "message": "File not found"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
