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
  scannedAt: Date;
  threatName?: string;
  threatLevel?: string;
}

export interface AnalysisReport {
  exifData?: ExifData;
  ocrResult?: OcrResult;
  virusScan: VirusScanResult;
  processedAt: Date;
}
