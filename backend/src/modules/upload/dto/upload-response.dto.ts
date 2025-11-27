import { FileStatus } from '../../../common/enums/file-status.enum';

export class UploadResponseDto {
  id: string;
  filename: string;
  originalName: string;
  size: number;
  mimeType: string;
  status: FileStatus;
  uploadedAt: Date;
  message: string;
}
