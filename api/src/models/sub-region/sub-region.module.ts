import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Region } from '../region/entities/region.entity';
import { Subregion } from './entities/sub-region.entity';
import { SubregionProfile } from 'src/shared/profiles/sub-region.profile';
import { SubregionController } from './sub-region.controller';
import { SubregionService } from './sub-region.service';
import { User } from '../user/entities/user.entity';

@Module({
  imports: [
      TypeOrmModule.forFeature([Subregion,Region, User]),
    ],
  controllers: [SubregionController],
  providers: [SubregionService,SubregionProfile],
  exports: [SubregionService],
})
export class SubregionModule {}
