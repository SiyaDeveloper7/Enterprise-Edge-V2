import { Module } from '@nestjs/common';
import { ProvinceService } from './province.service';
import { ProvinceController } from './province.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Province } from './entities/province.entity';
import { ProvinceProfile } from '../../shared/profiles/province.profile';
import { Incident } from '../incident/entities/incident.entity';
import { RegionProfile } from 'src/shared/profiles/region.profile';

@Module({
  imports: [TypeOrmModule.forFeature([Province, Incident])],
  controllers: [ProvinceController],
  providers: [ProvinceService, ProvinceProfile, RegionProfile],
  exports: [ProvinceService],
})
export class ProvinceModule {}
