import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetMemberDto } from '../../models/member/dto/get-member.dto';
import { Member } from '../../models/member/entities/member.entity';

@Injectable()
export class MemberProfile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        Member,
        GetMemberDto,
      );
    };
  }
}