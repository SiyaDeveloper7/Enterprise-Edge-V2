import { Module } from '@nestjs/common';
import { PartnerService } from './partner.service';
import { PartnerController } from './partner.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Partner } from './entities/partner.entity';
import { PartnerProfile } from '../../shared/profiles/partner.profile';
import { CloudinaryService } from 'src/shared/cloudinary/cloudinary.service';
import { EserviceProfile } from 'src/shared/profiles/eservice.profile';

@Module({
  imports: [
    TypeOrmModule.forFeature([Partner]),
  ],
  controllers: [PartnerController],
  providers: [PartnerService, PartnerProfile, CloudinaryService, EserviceProfile],
})
export class PartnerModule {}