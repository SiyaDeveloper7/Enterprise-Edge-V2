import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  forMember,
  mapFrom,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetSubregionDto } from 'src/models/sub-region/dto/get-sub-region.dto';
import { Subregion } from 'src/models/sub-region/entities/sub-region.entity';


@Injectable()
export class SubregionProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        Subregion,
        GetSubregionDto,
        forMember(
          (dest) => dest.regionId,
          mapFrom((src) => src.region?.id),
        ),
        forMember(
          (dest) => dest.name,
          mapFrom((src) => src.name),
        ),
        forMember((destination: GetSubregionDto) => destination.incidents, mapFrom((source: Subregion) => source.incidents)),
        forMember((destination: GetSubregionDto) => destination.region, mapFrom((source: Subregion) => source.region)),
        forMember((destination: GetSubregionDto) => destination.totalIncidents, mapFrom((source: any) => source.totalIncidents))
      );
    };
  }
}
