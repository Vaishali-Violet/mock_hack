import pandas as pd
from concurrent.futures import ThreadPoolExecutor
from pii_masker import mask_value_only, mask_pii
from utils.crypto import encrypt_value
import re


def process_chunk(chunk, masked_types=None, processing_mode='mask', original_filename=''):
    """Process a single chunk of CSV data"""
    if processing_mode == 'encrypt':
        # For encryption, we need to pass the filename for key derivation
        # We wrap the map lambda to handle the encryption logic
        return chunk.map(lambda x: mask_value_only(x, masked_types, mode='encrypt', filename=original_filename))
    return chunk.map(lambda x: mask_value_only(x, masked_types))


def process_csv_in_chunks(input_path, output_path, chunk_size=10000, masked_types=None, processing_mode='mask', original_filename=''):
    """
    Process CSV file in chunks and append to a single output file.
    """
    first = True
    executor = ThreadPoolExecutor(max_workers=4)
    
    for chunk in pd.read_csv(input_path, chunksize=chunk_size):
        future = executor.submit(process_chunk, chunk, masked_types, processing_mode, original_filename)
        masked_chunk = future.result()
        
        masked_chunk.to_csv(
            output_path,
            mode="a",
            header=first,
            index=False
        )
        first = False
    
    executor.shutdown(wait=True)


def process_csv_split(input_path, output_dir, file_id, chunk_size=200, masked_types=None, processing_mode='mask', original_filename=''):
    """
    Process CSV file and save each chunk as a separate file.
    Returns list of generated filenames.
    """
    generated_files = []
    merged_filename = f"masked_merged_{file_id}.csv"
    merged_path = f"{output_dir}/{merged_filename}"
    
    chunk_index = 1
    executor = ThreadPoolExecutor(max_workers=4)
    futures = []
    
    # helper to save chunk
    def save_chunk(chunk, index):
        filename = f"masked_part_{index}_{file_id}.csv"
        path = f"{output_dir}/{filename}"
        chunk.to_csv(path, index=False)
        return filename

    # Initialize merged file (remove if exists)
    import os
    if os.path.exists(merged_path):
        os.remove(merged_path)

    # Read and submit tasks
    first_chunk = True
    for chunk in pd.read_csv(input_path, chunksize=chunk_size):
        # mask data
        processed_chunk = process_chunk(chunk, masked_types, processing_mode, original_filename)
        
        # 1. Save separately (async)
        future = executor.submit(save_chunk, processed_chunk, chunk_index)
        futures.append(future)
        
        # 2. Append to merged file (sync to ensure order/safety or just simple appending)
        # Using simple append mode
        processed_chunk.to_csv(
            merged_path, 
            mode='a', 
            header=first_chunk, 
            index=False
        )
        first_chunk = False
        
        chunk_index += 1
        
    # Collect results from separate files
    for future in futures:
        generated_files.append(future.result())
        
    executor.shutdown(wait=True)
    return generated_files, merged_filename


def detect_pii_in_file(file_path, masked_types=None):
    """
    Scan file and return all PII detections with line numbers.
    Used for generating the detection report.
    """
    detections = []
    
    with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
        for line_num, line in enumerate(f, 1):
            # Check each PII pattern
            patterns = [
                (r"\b\d{4}\s?\d{4}\s?\d{4}\b", "Aadhaar"),
                (r"\b[6-9]\d{9}\b", "Phone"),
                (r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}", "Email"),
                (r"\b[A-Z]{5}[0-9]{4}[A-Z]\b", "PAN"),
                (r"\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b", "Credit Card"),
            ]
            
            # Filter patterns if masked_types is provided
            if masked_types:
                patterns = [p for p in patterns if p[1] in masked_types]
            
            for pattern, pii_type in patterns:
                for match in re.finditer(pattern, line):
                    detections.append({
                        "type": pii_type,
                        "value": match.group(),
                        "line": line_num,
                        "position": match.start()
                    })
    
    return detections
