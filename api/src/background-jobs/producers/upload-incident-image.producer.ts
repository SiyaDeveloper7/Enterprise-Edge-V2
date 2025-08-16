import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import { IncidentImageUploadDto } from 'src/models/upload/dto/incident-image-upload.dto';

@Injectable()
export class UploadIncidentImageProducer {

  logger: Logger = new Logger(UploadIncidentImageProducer.name);

  constructor(
    @InjectQueue('upload-incident-image')
    private readonly queue: Queue,
  ) { }

  uploadDocument = async (upload: IncidentImageUploadDto): Promise<void> => {
    try {
      await this.queue.add('upload', upload, {
        attempts: 5,
        removeOnComplete: true,
        priority: 1,
      }).then((res) => console.log(res, 'degrgr'));
    } catch (exception: any) {
      this.logger.error(exception);
    };
  };

};