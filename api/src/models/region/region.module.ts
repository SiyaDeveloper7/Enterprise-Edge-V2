import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RegionService } from './region.service';
import { RegionController } from './region.controller';
import { Region } from './entities/region.entity';
import { Province } from 'src/models/province/entities/province.entity';
import { RegionProfile } from 'src/shared/profiles/region.profile';
import { Incident } from '../incident/entities/incident.entity';
import { ProvinceProfile } from 'src/shared/profiles/province.profile';
import { SubregionProfile } from 'src/shared/profiles/sub-region.profile';

@Module({
  imports: [
    TypeOrmModule.forFeature([Region, Province, Incident]),
  ],
  controllers: [RegionController],
  providers: [RegionService, RegionProfile, ProvinceProfile, SubregionProfile],
  exports: [RegionService],
})
export class RegionModule {}
