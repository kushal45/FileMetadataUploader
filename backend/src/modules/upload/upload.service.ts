import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectQueue } from '@nestjs/bull';
import type{ Queue } from 'bull';
import { FileAnalysis } from '../analysis/entities/file-analysis.entity';
import { FileStatus } from '../../common/enums/file-status.enum';
import { UploadResponseDto } from './dto/upload-response.dto';
import { FileProcessingJob } from '../processing/processing.processor';

@Injectable()
export class UploadService {
  private readonly logger = new Logger(UploadService.name);

  constructor(
    @InjectRepository(FileAnalysis)
    private fileAnalysisRepository: Repository<FileAnalysis>,
    @InjectQueue('file-processing')
    private fileProcessingQueue: Queue<FileProcessingJob>,
  ) {}

  async handleFileUpload(
    file: Express.Multer.File,
  ): Promise<UploadResponseDto> {
    this.logger.log(`Processing upload: ${file.originalname} (${file.size} bytes)`);

    // Create database record
    const fileAnalysis = this.fileAnalysisRepository.create({
      filename: file.filename,
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
      path: file.path,
      status: FileStatus.UPLOADED,
    });

    const savedFile = await this.fileAnalysisRepository.save(fileAnalysis);
    this.logger.log(`File record created with ID: ${savedFile.id}`);

    // Enqueue processing job
    await this.fileProcessingQueue.add('process-file', {
      fileId: savedFile.id,
      filePath: savedFile.path,
      filename: savedFile.filename,
      mimeType: savedFile.mimeType,
    });

    this.logger.log(`File enqueued for processing: ${savedFile.id}`);

    return {
      id: savedFile.id,
      filename: savedFile.filename,
      originalName: savedFile.originalName,
      size: savedFile.size,
      mimeType: savedFile.mimeType,
      status: savedFile.status,
      uploadedAt: savedFile.uploadedAt,
      message: 'File uploaded successfully and queued for processing',
    };
  }
}
