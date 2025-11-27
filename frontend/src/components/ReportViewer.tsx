import React from 'react';
import { FileAnalysis } from '../types';
import './ReportViewer.css';

interface ReportViewerProps {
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

export const ReportViewer: React.FC<ReportViewerProps> = ({ file, onClose }) => {
  if (!file) return null;

  const { analysisReport } = file;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Analysis Report</h2>
          <button className="close-button" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          {/* File Information */}
          <section className="report-section">
            <h3>File Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Filename:</span>
                <span className="info-value">{file.originalName}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Size:</span>
                <span className="info-value">{formatFileSize(file.size)}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Type:</span>
                <span className="info-value">{file.mimeType}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Uploaded:</span>
                <span className="info-value">{formatDate(file.uploadedAt)}</span>
              </div>
              {file.processedAt && (
                <div className="info-item">
                  <span className="info-label">Processed:</span>
                  <span className="info-value">{formatDate(file.processedAt)}</span>
                </div>
              )}
            </div>
          </section>

          {/* Virus Scan Results */}
          {analysisReport?.virusScan && (
            <section className="report-section">
              <h3>Virus Scan Results</h3>
              <div className={`scan-result ${analysisReport.virusScan.passed ? 'passed' : 'failed'}`}>
                {analysisReport.virusScan.passed ? (
                  <>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <h4>No Threats Detected</h4>
                    <p>File is safe and clean</p>
                  </>
                ) : (
                  <>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <h4>Threat Detected!</h4>
                    {analysisReport.virusScan.threatName && (
                      <p className="threat-name">{analysisReport.virusScan.threatName}</p>
                    )}
                    {analysisReport.virusScan.threatLevel && (
                      <span className={`threat-level ${analysisReport.virusScan.threatLevel.toLowerCase()}`}>
                        {analysisReport.virusScan.threatLevel} Risk
                      </span>
                    )}
                  </>
                )}
                <p className="scan-time">Scanned: {formatDate(analysisReport.virusScan.scannedAt)}</p>
              </div>
            </section>
          )}

          {/* EXIF Data */}
          {analysisReport?.exifData && (
            <section className="report-section">
              <h3>EXIF Metadata</h3>
              <div className="exif-table">
                {Object.entries(analysisReport.exifData)
                  .filter(([_, value]) => value !== undefined && value !== null)
                  .map(([key, value]) => (
                    <div key={key} className="exif-row">
                      <span className="exif-key">{key}:</span>
                      <span className="exif-value">{String(value)}</span>
                    </div>
                  ))}
              </div>
            </section>
          )}

          {/* OCR Results */}
          {analysisReport?.ocrResult && analysisReport.ocrResult.text && (
            <section className="report-section">
              <div className="section-header">
                <h3>OCR Text Extraction</h3>
                <button
                  className="button-secondary"
                  onClick={() => copyToClipboard(analysisReport.ocrResult!.text)}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  Copy
                </button>
              </div>
              <div className="ocr-info">
                <span>Confidence: {analysisReport.ocrResult.confidence.toFixed(2)}%</span>
                <span>Language: {analysisReport.ocrResult.language}</span>
              </div>
              <div className="ocr-text">
                {analysisReport.ocrResult.text}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
