import React, { useEffect } from 'react';
import type { FileAnalysis } from '../types';
import { FileStatus } from '../types';
import './FileDetailModal.css';

interface FileDetailModalProps {
  file: FileAnalysis | null;
  onClose: () => void;
}

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleString();
};

export const FileDetailModal: React.FC<FileDetailModalProps> = ({ file, onClose }) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (file) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [file, onClose]);

  if (!file) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <div className="modal-header">
          <div>
            <h2 className="modal-title">File Analysis Report</h2>
            <p className="modal-filename">{file.originalName}</p>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          {/* File Metadata Section */}
          <section className="detail-section">
            <h3 className="section-title">File Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Status</span>
                <span className={`badge ${file.status.toLowerCase()}`}>
                  {file.status}
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">Size</span>
                <span className="info-value">{formatFileSize(file.size)}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Type</span>
                <span className="info-value">{file.mimeType}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Uploaded</span>
                <span className="info-value">{formatDate(file.uploadedAt)}</span>
              </div>
              {file.processedAt && (
                <div className="info-item">
                  <span className="info-label">Processed</span>
                  <span className="info-value">{formatDate(file.processedAt)}</span>
                </div>
              )}
            </div>
          </section>

          {/* Analysis Report */}
          {file.status === FileStatus.COMPLETED && file.analysisReport && (
            <>
              {/* EXIF Data Section */}
              {file.analysisReport.exifData && Object.keys(file.analysisReport.exifData).length > 0 && (
                <section className="detail-section">
                  <h3 className="section-title">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    EXIF Data
                  </h3>
                  <div className="exif-grid">
                    {Object.entries(file.analysisReport.exifData)
                      .filter(([key]) => key !== 'undefined')
                      .map(([key, value]) => (
                        <div key={key} className="exif-item">
                          <span className="exif-label">{key}</span>
                          <span className="exif-value">{String(value)}</span>
                        </div>
                      ))}
                  </div>
                </section>
              )}

              {/* OCR Results Section */}
              {file.analysisReport.ocrResult && (
                <section className="detail-section">
                  <h3 className="section-title">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    OCR Text Recognition
                  </h3>
                  <div className="ocr-content">
                    <div className="ocr-meta">
                      <span className="ocr-meta-item">
                        <strong>Confidence:</strong> {(file.analysisReport.ocrResult.confidence * 100).toFixed(1)}%
                      </span>
                      <span className="ocr-meta-item">
                        <strong>Language:</strong> {file.analysisReport.ocrResult.language}
                      </span>
                    </div>
                    <div className="ocr-text">
                      {file.analysisReport.ocrResult.text || 'No text detected'}
                    </div>
                  </div>
                </section>
              )}

              {/* Virus Scan Section */}
              <section className="detail-section">
                <h3 className="section-title">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  Virus Scan
                </h3>
                <div className="virus-scan-result">
                  <div className={`scan-status ${file.analysisReport.virusScan.passed ? 'passed' : 'failed'}`}>
                    {file.analysisReport.virusScan.passed ? (
                      <>
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                          <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                        <span>No threats detected</span>
                      </>
                    ) : (
                      <>
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" />
                          <line x1="15" y1="9" x2="9" y2="15" />
                          <line x1="9" y1="9" x2="15" y2="15" />
                        </svg>
                        <span>Threat detected</span>
                      </>
                    )}
                  </div>
                  <div className="scan-details">
                    <div className="scan-detail-item">
                      <span className="scan-label">Scanned at:</span>
                      <span className="scan-value">{formatDate(file.analysisReport.virusScan.scannedAt)}</span>
                    </div>
                    {file.analysisReport.virusScan.threatName && (
                      <div className="scan-detail-item">
                        <span className="scan-label">Threat name:</span>
                        <span className="scan-value threat-name">{file.analysisReport.virusScan.threatName}</span>
                      </div>
                    )}
                    {file.analysisReport.virusScan.threatLevel && (
                      <div className="scan-detail-item">
                        <span className="scan-label">Threat level:</span>
                        <span className="scan-value threat-level">{file.analysisReport.virusScan.threatLevel}</span>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            </>
          )}

          {/* Processing Status */}
          {file.status === FileStatus.PROCESSING && (
            <section className="detail-section">
              <div className="processing-status">
                <div className="spinner-large"></div>
                <h3>Processing file...</h3>
                <p>Analysis in progress. This may take a moment.</p>
              </div>
            </section>
          )}

          {/* Failed Status */}
          {file.status === FileStatus.FAILED && (
            <section className="detail-section">
              <div className="failed-status">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <h3>Processing Failed</h3>
                <p>An error occurred while processing this file.</p>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
