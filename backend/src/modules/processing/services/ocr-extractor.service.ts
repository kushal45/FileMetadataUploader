import { Injectable, Logger } from '@nestjs/common';
import { createWorker } from 'tesseract.js';
import { OcrResult } from '../../../common/interfaces/analysis-report.interface';
import * as fs from 'fs';
const pdfParse = require('pdf-parse');

@Injectable()
export class OcrExtractorService {
  private readonly logger = new Logger(OcrExtractorService.name);

  async extractText(filePath: string, mimeType: string): Promise<OcrResult | null> {
    try {
      // Handle PDFs separately since Tesseract.js doesn't support PDFs
      if (mimeType === 'application/pdf') {
        return await this.extractTextFromPdf(filePath);
      }

      // Handle images with OCR
      if (mimeType.startsWith('image/')) {
        return await this.extractTextFromImage(filePath);
      }

      this.logger.log(`Skipping OCR for unsupported file type: ${mimeType}`);
      return null;
    } catch (error) {
      this.logger.error(`Error extracting text: ${error.message}`);
      return null;
    }
  }

  private async extractTextFromPdf(filePath: string): Promise<OcrResult | null> {
    try {
      this.logger.log(`Starting PDF text extraction from: ${filePath}`);
      
      const dataBuffer = fs.readFileSync(filePath);
      const pdfData = await pdfParse(dataBuffer);

      const result: OcrResult = {
        text: pdfData.text.trim(),
        confidence: 100, // PDF text extraction is 100% accurate
        language: 'eng',
      };

      this.logger.log(`PDF text extraction successful: ${result.text.length} characters`);
      return result;
    } catch (error) {
      this.logger.error(`Error extracting PDF text: ${error.message}`);
      return null;
    }
  }

  private async extractTextFromImage(filePath: string): Promise<OcrResult | null> {
    try {
      this.logger.log(`Starting OCR extraction from image: ${filePath}`);
      
      // Create Tesseract worker
      const worker = await createWorker('eng');
      
      // Perform OCR
      const { data } = await worker.recognize(filePath);
      
      await worker.terminate();

      const result: OcrResult = {
        text: data.text.trim(),
        confidence: data.confidence,
        language: 'eng',
      };

      this.logger.log(`OCR extraction successful: ${result.text.length} characters, confidence: ${result.confidence.toFixed(2)}%`);
      return result;
    } catch (error) {
      this.logger.error(`Error extracting OCR text from image: ${error.message}`);
      return null;
    }
  }
}
