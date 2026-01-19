import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    file: null,
    processing: false,
    mode: 'mask', // 'mask' | 'encrypt'
    analysisResult: null,
    uploadProgress: 0,
    detections: [
        { label: "Aadhaar Number", type: "Aadhaar", enabled: true },
        { label: "Email Addresses", type: "Email", enabled: true },
        { label: "PAN Number", type: "PAN", enabled: true },
        { label: "Credit Cards", type: "Credit Card", enabled: true },
        { label: "Phone Numbers", type: "Phone", enabled: true },
    ],
    chunkSize: 10000,
};

const uploadSlice = createSlice({
    name: 'upload',
    initialState,
    reducers: {
        setFile: (state, action) => {
            state.file = action.payload;
        },
        setProcessing: (state, action) => {
            state.processing = action.payload;
        },
        setAnalysisResult: (state, action) => {
            state.analysisResult = action.payload;
        },
        setProcessingMode: (state, action) => {
            state.mode = action.payload;
        },
        toggleDetection: (state, action) => {
            const index = action.payload;
            state.detections[index].enabled = !state.detections[index].enabled;
        },
        resetUploadState: (state) => {
            state.file = null;
            state.processing = false;
            state.analysisResult = null;
        },
        setChunkSize: (state, action) => {
            state.chunkSize = action.payload;
        }
    },
});

export const { setFile, setProcessing, setAnalysisResult, toggleDetection, resetUploadState, setProcessingMode, setChunkSize } = uploadSlice.actions;
export default uploadSlice.reducer;
