export const FileStatus = {
  UPLOADED: 'UPLOADED',
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
} as const;

export type FileStatus = typeof FileStatus[keyof typeof FileStatus];

export interface ExifData {
  make?: string;
  model?: string;
  dateTime?: string;
  latitude?: number;
  longitude?: number;
  iso?: number;
  fNumber?: number;
  exposureTime?: string;
  focalLength?: number;
  [key: string]: any;
}

export interface OcrResult {
  text: string;
  confidence: number;
  language: string;
}

export interface VirusScanResult {
  passed: boolean;
  scannedAt: string;
  threatName?: string;
  threatLevel?: string;
}

export interface AnalysisReport {
  exifData?: ExifData;
  ocrResult?: OcrResult;
  virusScan: VirusScanResult;
  processedAt: string;
}

export interface FileAnalysis {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  status: FileStatus;
  analysisReport: AnalysisReport | null;
  uploadedAt: string;
  processedAt?: string;
}

export interface UploadResponse {
  id: string;
  filename: string;
  originalName: string;
  size: number;
  mimeType: string;
  status: FileStatus;
  uploadedAt: string;
  message: string;
}
