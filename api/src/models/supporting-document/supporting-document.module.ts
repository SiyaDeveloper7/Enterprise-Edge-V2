import { Module } from '@nestjs/common';
import { SupportingDocumentService } from './supporting-document.service';
import { SupportingDocumentController } from './supporting-document.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SupportingDocument } from './entities/supporting-document.entity';
import { S3Service } from 'src/shared/aws/s3.service';
import { SupportingDocumentProfile } from 'src/shared/profiles/supporting-document.profile';
import { CloudinaryService } from 'src/shared/cloudinary/cloudinary.service';


@Module({
  imports: [
    TypeOrmModule.forFeature([SupportingDocument]),
  ],
  controllers: [SupportingDocumentController],
  providers: [SupportingDocumentService, SupportingDocumentProfile, S3Service, CloudinaryService],
})
export class SupportingDocumentModule {}