import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import * as cloudinary from 'cloudinary';
import { ConfigService } from '@nestjs/config';
import { Readable } from 'stream';
import { UploadApiResponse } from 'cloudinary';

@Injectable()
export class CloudinaryService {
  private readonly logger = new Logger(CloudinaryService.name);

  constructor(private configService: ConfigService) {
    cloudinary.v2.config({
      cloud_name: this.configService.get<string>('CLOUD_NAME'),
      api_key: this.configService.get<string>('API_KEY'),
      api_secret: this.configService.get<string>('API_SECRET'),
    });
  }

  async uploadFile(base64: string, filename: string): Promise<string> {
    try {
      const mimeType: string = base64.match(/^data:(.*?);base64,/)?.[1];
      const pureBase64: string = base64.replace(/^data:(.*?);base64,/, '');
      const dataUri: string = `data:${mimeType};base64,${pureBase64}`;
      const resourceType = mimeType.startsWith('image') ? 'image' : 'raw';

      const uploadResult: UploadApiResponse = await cloudinary.v2.uploader.upload(dataUri, {
        folder: 'eff-party',
        public_id: filename,
        resource_type: resourceType,
      });
      return uploadResult.url;
    } catch (error) {
      this.logger.error('Failed to upload to Cloudinary', error);
      throw new InternalServerErrorException('Cloudinary upload failed');
    }
  }
}
