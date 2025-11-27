import { Controller, Get, Param } from '@nestjs/common';
import { AnalysisService } from './analysis.service';
import { FileAnalysis } from './entities/file-analysis.entity';

@Controller('analysis')
export class AnalysisController {
  constructor(private readonly analysisService: AnalysisService) {}

  @Get(':id')
  async getAnalysis(@Param('id') id: string): Promise<FileAnalysis> {
    return this.analysisService.findById(id);
  }

  @Get()
  async getAllAnalyses(): Promise<FileAnalysis[]> {
    return this.analysisService.findAll();
  }
}
