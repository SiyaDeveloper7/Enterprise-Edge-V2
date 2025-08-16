import { Module } from '@nestjs/common';
import { HouseHoldOccupantService } from './house-hold-occupant.service';
import { HouseHoldOccupantController } from './house-hold-occupant.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HouseHoldOccupant } from './entities/house-hold-occupant.entity';
import { HouseHoldOccupantProfile } from '../../shared/profiles/house-hold-occupant.profile';

@Module({
  imports: [
    TypeOrmModule.forFeature([HouseHoldOccupant]),
  ],
  controllers: [HouseHoldOccupantController],
  providers: [HouseHoldOccupantService, HouseHoldOccupantProfile],
})
export class HouseHoldOccupantModule {}