import { Injectable } from '@nestjs/common';
import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { BaseProcessor } from '../base-processor.processor';
import { CreateUploadDto } from 'src/models/upload/dto/create-upload.dto';
import { UploadService } from 'src/models/upload/upload.service';
import { FileDto, IncidentImageUploadDto } from 'src/models/upload/dto/incident-image-upload.dto';
import { S3Service } from 'src/shared/aws/s3.service';

@Injectable()
@Processor('upload-incident-image')
export class MailProcessor extends BaseProcessor {

  constructor(
    private readonly s3Service: S3Service,
    private readonly uploadService: UploadService  
  ) {
    super();
  }

  @Process('upload')
  async uploadDocument(job: Job<IncidentImageUploadDto>): Promise<void> {
    const { fileType, files } = job.data;
    files.forEach(async (file: FileDto) => {
      const arrayBuffer: ArrayBuffer = this.binaryToArrayBuffer(file.base64);
      const buffer: Buffer = Buffer.from(arrayBuffer);
      // const url: string = await this.s3Service.uploadFile(buffer, file.name);
      // const data: CreateUploadDto = {
      //   name: file.name,
      //   // url: url
      // };
      // console.log(data)
      // this.uploadService.create(data)
    });
  };

  private binaryToArrayBuffer(data: string): ArrayBuffer {
    const buffer: ArrayBuffer = new ArrayBuffer(data.length);
    const view: Uint8Array = new Uint8Array(buffer);
    for (let i = 0; i < data.length; i++) {
      view[i] = data.charCodeAt(i) & 0xff;
    };
    return buffer;
  };
  
};