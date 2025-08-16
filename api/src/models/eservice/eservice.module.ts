import { Module } from '@nestjs/common';
import { EserviceService } from './eservice.service';
import { EserviceController } from './eservice.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Eservice } from './entities/eservice.entity';
import { EserviceProfile } from '../../shared/profiles/eservice.profile';
import { S3Service } from 'src/shared/aws/s3.service';
import { Partner } from '../partner/entities/partner.entity';
import { PartnerProfile } from 'src/shared/profiles/partner.profile';
import { EserviceType } from '../eservice-type/entities/eservice-type.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Eservice, Partner, EserviceType]),
  ],
  controllers: [EserviceController],
  providers: [EserviceService, EserviceProfile, S3Service, PartnerProfile],
})
export class EserviceModule {}
