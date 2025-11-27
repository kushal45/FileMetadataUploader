import axios from 'axios';
import type { FileAnalysis, UploadResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const uploadFile = async (
  file: File,
  onProgress?: (progress: number) => void
): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post<UploadResponse>('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (onProgress && progressEvent.total) {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onProgress(percentCompleted);
      }
    },
  });

  return response.data;
};

export const getAnalysis = async (id: string): Promise<FileAnalysis> => {
  const response = await api.get<FileAnalysis>(`/analysis/${id}`);
  return response.data;
};

export const getAllAnalyses = async (): Promise<FileAnalysis[]> => {
  const response = await api.get<FileAnalysis[]>('/analysis');
  return response.data;
};

export default api;
