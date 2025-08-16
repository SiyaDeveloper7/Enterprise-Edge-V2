import { Module } from '@nestjs/common';
import { WardService } from './ward.service';
import { WardController } from './ward.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ward } from './entities/ward.entity';
import { WardProfile } from 'src/shared/profiles/ward.profile';
import { Subregion } from '../sub-region/entities/sub-region.entity';

@Module({
  imports: [
      TypeOrmModule.forFeature([Ward, Subregion]),
    ],
  controllers: [WardController],
  providers: [WardService,WardProfile]
})
export class WardModule {}
