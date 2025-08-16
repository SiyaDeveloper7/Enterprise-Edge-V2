import { Injectable } from '@nestjs/common';
import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { BaseProcessor } from '../base-processor.processor';
import { S3Service } from 'src/shared/aws/s3.service';

@Injectable()
@Processor('upload-document')
export class MailProcessor extends BaseProcessor {
  constructor(private s3Service: S3Service) {
    super();
  }
  @Process('upload')
  async uploadDocument(job: Job): Promise<void> {//Promise<string>
    const { document, name } = job.data;
    const arrayBuffer: ArrayBuffer = this.binaryToArrayBuffer(document);
    const buffer: Buffer = Buffer.from(arrayBuffer);
    // return await this.s3Service.uploadFile(buffer, name);
  }

  private binaryToArrayBuffer(data: string): ArrayBuffer {
    const buffer: ArrayBuffer = new ArrayBuffer(data.length);
    const view: Uint8Array = new Uint8Array(buffer);
    for (let i = 0; i < data.length; i++) {
      view[i] = data.charCodeAt(i) & 0xff;
    }
    return buffer;
  }
}
