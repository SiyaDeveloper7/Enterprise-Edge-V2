import { Module } from '@nestjs/common';
import { IncidentService } from './incident.service';
import { IncidentController } from './incident.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Incident } from './entities/incident.entity';
import { IncidentProfile } from '../../shared/profiles/incident.profile';
import { UploadService } from '../upload/upload.service';
import { Upload } from '../upload/entities/upload.entity';
import { CloudinaryService } from 'src/shared/cloudinary/cloudinary.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Incident, Upload]),
  ],
  controllers: [IncidentController],
  providers: [IncidentService, IncidentProfile, UploadService, CloudinaryService],
})
export class IncidentModule {}