import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetEserviceTypeDto } from '../../models/eservice-type/dto/get-eservice-type.dto';
import { EserviceType } from '../../models/eservice-type/entities/eservice-type.entity';

@Injectable()
export class EserviceTypeProfile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        EserviceType,
        GetEserviceTypeDto,
      );
    };
  }
}