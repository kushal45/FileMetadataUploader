import { Injectable, Logger } from '@nestjs/common';
import * as exifr from 'exifr';
import { ExifData } from '../../../common/interfaces/analysis-report.interface';

@Injectable()
export class ExifExtractorService {
  private readonly logger = new Logger(ExifExtractorService.name);

  async extractExif(filePath: string, mimeType: string): Promise<ExifData | null> {
    try {
      // Only process image files
      if (!mimeType.startsWith('image/')) {
        this.logger.log(`Skipping EXIF extraction for non-image file: ${mimeType}`);
        return null;
      }

      this.logger.log(`Extracting EXIF data from: ${filePath}`);
      const exifData = await exifr.parse(filePath, {
        pick: [
          'Make',
          'Model',
          'DateTime',
          'DateTimeOriginal',
          'latitude',
          'longitude',
          'ISO',
          'FNumber',
          'ExposureTime',
          'FocalLength',
          'LensModel',
          'Flash',
          'WhiteBalance',
          'ImageWidth',
          'ImageHeight',
        ],
      });

      if (!exifData) {
        this.logger.log('No EXIF data found in image');
        return null;
      }

      // Transform to our interface format
      const result: ExifData = {
        make: exifData.Make,
        model: exifData.Model,
        dateTime: exifData.DateTime || exifData.DateTimeOriginal,
        latitude: exifData.latitude,
        longitude: exifData.longitude,
        iso: exifData.ISO,
        fNumber: exifData.FNumber,
        exposureTime: exifData.ExposureTime?.toString(),
        focalLength: exifData.FocalLength,
        lensModel: exifData.LensModel,
        flash: exifData.Flash,
        whiteBalance: exifData.WhiteBalance,
        imageWidth: exifData.ImageWidth,
        imageHeight: exifData.ImageHeight,
      };

      this.logger.log(`EXIF extraction successful: ${Object.keys(result).length} fields found`);
      return result;
    } catch (error) {
      this.logger.error(`Error extracting EXIF data: ${error.message}`);
      return null;
    }
  }
}
