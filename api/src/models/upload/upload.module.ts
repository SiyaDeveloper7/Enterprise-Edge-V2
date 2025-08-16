import { Module } from '@nestjs/common';
import { UploadService } from './upload.service';
import { UploadController } from './upload.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Upload } from './entities/upload.entity';
import { UploadProfile } from '../../shared/profiles/upload.profile';
import { CloudinaryService } from 'src/shared/cloudinary/cloudinary.service';
// import { S3Service } from 'src/shared/providers/aws/s3.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Upload]),
  ],
  controllers: [UploadController],
  providers: [UploadService, UploadProfile, CloudinaryService],
})
export class UploadModule {}