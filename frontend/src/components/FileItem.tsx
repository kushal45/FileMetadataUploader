import React from 'react';
import type { FileAnalysis } from '../types';
import { FileStatus } from '../types';
import './FileItem.css';

interface FileItemProps {
  file: FileAnalysis;
  onClick: () => void;
}

const getStatusIcon = (status: FileStatus) => {
  switch (status) {
    case FileStatus.UPLOADED:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      );
    case FileStatus.PROCESSING:
      return <div className="spinner"></div>;
    case FileStatus.COMPLETED:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      );
    case FileStatus.FAILED:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      );
  }
};

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleString();
};

export const FileItem: React.FC<FileItemProps> = ({ file, onClick }) => {
  return (
    <div className="file-item card" onClick={onClick}>
      <div className="file-item-header">
        <div className="file-icon">
          {file.mimeType.startsWith('image/') ? (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          ) : file.mimeType === 'application/pdf' ? (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          ) : (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
              <polyline points="13 2 13 9 20 9" />
            </svg>
          )}
        </div>
        <div className={`badge ${file.status.toLowerCase()}`}>
          {getStatusIcon(file.status)}
          {file.status}
        </div>
      </div>

      <div className="file-item-body">
        <h3 className="file-name">{file.originalName}</h3>
        <div className="file-meta">
          <span>{formatFileSize(file.size)}</span>
          <span>•</span>
          <span>{file.mimeType}</span>
        </div>
        <div className="file-date">
          Uploaded {formatDate(file.uploadedAt)}
        </div>
      </div>

      {file.status === FileStatus.COMPLETED && (
        <div className="file-item-footer">
          <span className="view-report-text">Click to view report →</span>
        </div>
      )}
    </div>
  );
};
