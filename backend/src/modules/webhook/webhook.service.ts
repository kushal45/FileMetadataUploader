import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FileStatus } from '../../common/enums/file-status.enum';
import { AnalysisReport } from '../../common/interfaces/analysis-report.interface';
import axios from 'axios';

@Injectable()
export class WebhookService {
  private readonly logger = new Logger(WebhookService.name);
  private readonly webhookUrl: string;

  constructor(private configService: ConfigService) {
    this.webhookUrl = this.configService.get<string>('WEBHOOK_URL') || 'http://localhost:3001/webhook';
  }

  async notifyCompletion(
    fileId: string,
    status: FileStatus,
    analysisReport: AnalysisReport | null,
  ): Promise<void> {
    try {
      this.logger.log(`Sending webhook notification for file ${fileId} with status ${status}`);
      
      const payload = {
        fileId,
        status,
        timestamp: new Date().toISOString(),
        summary: {
          hasExif: !!analysisReport?.exifData,
          hasOcr: !!analysisReport?.ocrResult,
          virusPassed: analysisReport?.virusScan.passed ?? false,
        },
      };

      await axios.post(this.webhookUrl, payload, {
        timeout: 5000,
        headers: {
          'Content-Type': 'application/json',
        },
      });

      this.logger.log(`Webhook notification sent successfully for file ${fileId}`);
    } catch (error) {
      this.logger.error(`Failed to send webhook notification: ${error.message}`);
      // Don't throw - webhook failure shouldn't break processing
    }
  }
}
