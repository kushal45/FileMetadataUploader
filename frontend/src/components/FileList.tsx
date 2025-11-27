import React, { useState, useEffect } from 'react';
import type { FileAnalysis } from '../types';
import { FileStatus } from '../types';
import { FileItem } from './FileItem';
import { getAllAnalyses } from '../services/api';
import './FileList.css';

interface FileListProps {
  refreshTrigger: number;
  onFileSelect: (file: FileAnalysis) => void;
}

export const FileList: React.FC<FileListProps> = ({ refreshTrigger, onFileSelect }) => {
  const [files, setFiles] = useState<FileAnalysis[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFiles = async () => {
    try {
      const data = await getAllAnalyses();
      setFiles(data);
      setError(null);
    } catch (err) {
      setError('Failed to load files');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, [refreshTrigger]);

  // Auto-refresh for processing files
  useEffect(() => {
    const hasProcessingFiles = files.some(
      (file) => file.status === FileStatus.PROCESSING || file.status === FileStatus.UPLOADED
    );

    if (!hasProcessingFiles) return;

    const interval = setInterval(fetchFiles, 3000);
    return () => clearInterval(interval);
  }, [files]);

  if (loading) {
    return (
      <div className="file-list-loading">
        <div className="spinner-large"></div>
        <p>Loading files...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="file-list-error">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <p>{error}</p>
        <button className="button" onClick={fetchFiles}>
          Retry
        </button>
      </div>
    );
  }

  if (files.length === 0) {
    return (
      <div className="file-list-empty">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
          <polyline points="13 2 13 9 20 9" />
        </svg>
        <h3>No files uploaded yet</h3>
        <p>Upload your first file to get started!</p>
      </div>
    );
  }

  return (
    <div className="file-list">
      <div className="file-list-header">
        <h2>Uploaded Files ({files.length})</h2>
        <button className="button-secondary" onClick={fetchFiles}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="23 4 23 10 17 10" />
            <polyline points="1 20 1 14 7 14" />
            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
          </svg>
          Refresh
        </button>
      </div>

      <div className="file-grid">
        {files.map((file) => (
          <FileItem key={file.id} file={file} onClick={() => onFileSelect(file)} />
        ))}
      </div>
    </div>
  );
};
