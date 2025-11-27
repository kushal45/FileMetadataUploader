import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bull';
import { UploadController } from './upload.controller';
import { UploadService } from './upload.service';
import { FileAnalysis } from '../analysis/entities/file-analysis.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([FileAnalysis]),
    BullModule.registerQueue({
      name: 'file-processing',
    }),
  ],
  controllers: [UploadController],
  providers: [UploadService],
})
export class UploadModule {}
