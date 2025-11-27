import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { FileProcessingProcessor } from './processing.processor';
import { ExifExtractorService } from './services/exif-extractor.service';
import { OcrExtractorService } from './services/ocr-extractor.service';
import { VirusScannerService } from './services/virus-scanner.service';
import { AnalysisModule } from '../analysis/analysis.module';
import { WebhookModule } from '../webhook/webhook.module';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'file-processing',
    }),
    AnalysisModule,
    WebhookModule,
  ],
  providers: [
    FileProcessingProcessor,
    ExifExtractorService,
    OcrExtractorService,
    VirusScannerService,
  ],
  exports: [BullModule],
})
export class ProcessingModule {}
