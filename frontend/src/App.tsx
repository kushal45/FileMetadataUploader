import { useState } from 'react';
import { FileUpload } from './components/FileUpload';
import { FileList } from './components/FileList';
import { FileDetailModal } from './components/FileDetailModal';
import type { UploadResponse } from './types';
import type { FileAnalysis } from './types';
import './App.css';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [selectedFile, setSelectedFile] = useState<FileAnalysis | null>(null);

  const handleUploadSuccess = (_response: UploadResponse) => {
    // Trigger a refresh of the file list
    setRefreshTrigger(prev => prev + 1);
  };

  const handleFileSelect = (file: FileAnalysis) => {
    setSelectedFile(file);
  };

  const handleCloseModal = () => {
    setSelectedFile(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">File Metadata Uploader</h1>
          <p className="app-subtitle">
            Upload files and extract comprehensive metadata with AI-powered analysis
          </p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <section className="hero-section">
            <div className="hero-content">
              <h2>Intelligent File Analysis</h2>
              <p>
                Upload images, PDFs, or text files to extract EXIF data, perform OCR text recognition,
                and run automated virus scans. Get detailed analysis reports in seconds.
              </p>
            </div>
          </section>

          <section className="upload-section">
            <FileUpload onUploadSuccess={handleUploadSuccess} />
          </section>

          <section className="files-section">
            <FileList 
              refreshTrigger={refreshTrigger} 
              onFileSelect={handleFileSelect}
            />
          </section>
        </div>
      </main>

      <FileDetailModal 
        file={selectedFile} 
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
