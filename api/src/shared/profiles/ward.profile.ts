import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  forMember,
  mapFrom,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetWardDto } from 'src/models/ward/dto/get-ward.dto';
import { Ward } from 'src/models/ward/entities/ward.entity';

@Injectable()
export class WardProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        Ward,
        GetWardDto,
        forMember(
          (dest) => dest.subregionId,
          mapFrom((src) => src.subregion?.id),
        ),
        forMember(
          (dest) => dest.name,
          mapFrom((src) => src.name),
        ),
      );
    };
  }
}
