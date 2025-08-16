import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import { CreateSupportingDocumentDto } from '../../models/supporting-document/dto/create-supporting-document.dto';

@Injectable()
export class MailProducer {
  constructor(
    @InjectQueue('upload-document')
    private readonly documentQueue: Queue,
  ) {}

  uploadDocument = async (
    document: CreateSupportingDocumentDto,
  ): Promise<void> => {
    try {
      await this.documentQueue.add('upload', document, {
        attempts: 5,
        removeOnComplete: true,
        priority: 1,
      });
    } catch (exception: any) {
      console.log(exception);
    }
  };
}
