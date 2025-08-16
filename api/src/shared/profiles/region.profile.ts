import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  forMember,
  mapFrom,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetRegionDto } from 'src/models/region/dto/get-region.dto';
import { Region } from 'src/models/region/entities/region.entity';


@Injectable()
export class RegionProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        Region,
        GetRegionDto,
         forMember((destination: GetRegionDto) => destination.province, mapFrom((source: Region) => source.province)),
         forMember((destination: GetRegionDto) => destination.subregions, mapFrom((source: Region) => source.subregions)),
        forMember((destination: GetRegionDto) => destination.totalSubregions, mapFrom((source: any) => source.totalSubregions))
      );
    };
  }
}
