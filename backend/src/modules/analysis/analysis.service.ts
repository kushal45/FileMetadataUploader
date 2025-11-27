import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FileAnalysis } from './entities/file-analysis.entity';
import { FileStatus } from '../../common/enums/file-status.enum';
import { AnalysisReport } from '../../common/interfaces/analysis-report.interface';

@Injectable()
export class AnalysisService {
  constructor(
    @InjectRepository(FileAnalysis)
    private fileAnalysisRepository: Repository<FileAnalysis>,
  ) {}

  async findById(id: string): Promise<FileAnalysis> {
    const fileAnalysis = await this.fileAnalysisRepository.findOne({
      where: { id },
    });

    if (!fileAnalysis) {
      throw new NotFoundException(`File analysis with ID ${id} not found`);
    }

    return fileAnalysis;
  }

  async updateStatus(
    id: string,
    status: FileStatus,
    analysisReport?: AnalysisReport,
  ): Promise<FileAnalysis> {
    const fileAnalysis = await this.findById(id);
    
    fileAnalysis.status = status;
    
    if (analysisReport) {
      fileAnalysis.analysisReport = analysisReport;
    }
    
    if (status === FileStatus.COMPLETED || status === FileStatus.FAILED) {
      fileAnalysis.processedAt = new Date();
    }

    return this.fileAnalysisRepository.save(fileAnalysis);
  }

  async findAll(): Promise<FileAnalysis[]> {
    return this.fileAnalysisRepository.find({
      order: { uploadedAt: 'DESC' },
    });
  }
}
