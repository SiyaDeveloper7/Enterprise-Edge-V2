import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  forMember,
  mapFrom,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetVotingDistrictDto } from 'src/models/voting-district/dto/get-voting-district.dto';
import { VotingDistrict } from 'src/models/voting-district/entities/voting-district.entity';

@Injectable()
export class VotingDistrictProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        VotingDistrict,
        GetVotingDistrictDto,
        forMember(
          (dest) => dest.wardId,
          mapFrom((src) => src.ward?.id),
        ),
        forMember(
          (dest) => dest.name,
          mapFrom((src) => src.name),
        ),
        forMember(
          (dest) => dest.code,
          mapFrom((src) => src.code),
        ),
      );
    };
  }
}
