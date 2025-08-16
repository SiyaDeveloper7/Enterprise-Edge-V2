import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  forMember,
  mapFrom,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetProvinceDto } from '../../models/province/dto/get-province.dto';
import { Province } from '../../models/province/entities/province.entity';

@Injectable()
export class ProvinceProfile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        Province,
        GetProvinceDto,
        // forMember((destination: GetProvinceDto) => destination.regions, mapFrom((source: Province) => source.regions)),
        forMember((destination: GetProvinceDto) => destination.totalRegions, mapFrom((source: any) => source.totalRegions))
      );
    };
  }
}