import { Process, Processor } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import type { Job } from 'bull';
import { AnalysisService } from '../analysis/analysis.service';
import { ExifExtractorService } from './services/exif-extractor.service';
import { OcrExtractorService } from './services/ocr-extractor.service';
import { VirusScannerService } from './services/virus-scanner.service';
import { FileStatus } from '../../common/enums/file-status.enum';
import { AnalysisReport } from '../../common/interfaces/analysis-report.interface';
import { WebhookService } from '../webhook/webhook.service';

export interface FileProcessingJob {
  fileId: string;
  filePath: string;
  filename: string;
  mimeType: string;
}

@Processor('file-processing')
export class FileProcessingProcessor {
  private readonly logger = new Logger(FileProcessingProcessor.name);

  constructor(
    private readonly analysisService: AnalysisService,
    private readonly exifExtractor: ExifExtractorService,
    private readonly ocrExtractor: OcrExtractorService,
    private readonly virusScanner: VirusScannerService,
    private readonly webhookService: WebhookService,
  ) {}

  @Process('process-file')
  async handleFileProcessing(job: Job<FileProcessingJob>) {
    const { fileId, filePath, filename, mimeType } = job.data;
    this.logger.log(`Starting processing for file: ${filename} (ID: ${fileId})`);

    try {
      // Update status to PROCESSING
      await this.analysisService.updateStatus(fileId, FileStatus.PROCESSING);
      this.logger.log(`Status updated to PROCESSING for file: ${fileId}`);

      // Execute processing pipeline
      const [exifData, ocrResult, virusScan] = await Promise.all([
        this.exifExtractor.extractExif(filePath, mimeType),
        this.ocrExtractor.extractText(filePath, mimeType),
        this.virusScanner.scanFile(filePath, filename),
      ]);

      // Generate analysis report
      const analysisReport: AnalysisReport = {
        exifData: exifData || undefined,
        ocrResult: ocrResult || undefined,
        virusScan,
        processedAt: new Date(),
      };

      // Determine final status based on virus scan
      const finalStatus = virusScan.passed 
        ? FileStatus.COMPLETED 
        : FileStatus.FAILED;

      // Update with final status and report
      await this.analysisService.updateStatus(
        fileId,
        finalStatus,
        analysisReport,
      );

      this.logger.log(`Processing completed for file: ${filename} - Status: ${finalStatus}`);

      // Trigger webhook notification
      await this.webhookService.notifyCompletion(fileId, finalStatus, analysisReport);

    } catch (error) {
      this.logger.error(`Error processing file ${filename}: ${error.message}`, error.stack);
      
      // Update status to FAILED
      await this.analysisService.updateStatus(fileId, FileStatus.FAILED);
      
      // Notify webhook of failure
      await this.webhookService.notifyCompletion(fileId, FileStatus.FAILED, null);
    }
  }
}
