import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetHouseHoldOccupantDto } from '../../models/house-hold-occupant/dto/get-house-hold-occupant.dto';
import { HouseHoldOccupant } from '../../models/house-hold-occupant/entities/house-hold-occupant.entity';

@Injectable()
export class HouseHoldOccupantProfile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        HouseHoldOccupant,
        GetHouseHoldOccupantDto,
      );
    };
  };

};