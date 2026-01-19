import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const maskCsv = async (file, maskedTypes = null, processingMode = 'mask') => {
    const formData = new FormData();
    formData.append('file', file);
    if (maskedTypes) {
        formData.append('masked_types', maskedTypes.join(','));
    }
    formData.append('processing_mode', processingMode);

    const response = await axios.post(`${API_URL}/mask`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data;
};

export const analyzeCsv = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await axios.post(`${API_URL}/analyze`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const maskSplit = async (fileId, chunkSize, originalFilename, maskedTypes = null, processingMode = 'mask') => {
    const response = await axios.post(`${API_URL}/mask-split`, {
        file_id: fileId,
        chunk_size: chunkSize,
        original_filename: originalFilename,
        masked_types: maskedTypes,
        processing_mode: processingMode
    });
    return response.data;
};

export const getDownloadUrl = (filename) => `${API_URL}/download/${encodeURIComponent(filename)}`;

export const downloadFile = async (filename) => {
    const response = await axios.get(getDownloadUrl(filename), {
        responseType: 'blob',
    });
    return response.data;
};

export const cleanupFile = async (filename) => {
    const response = await axios.delete(`${API_URL}/cleanup/${filename}`);
    return response.data;
};
