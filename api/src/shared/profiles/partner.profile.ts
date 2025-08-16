import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  forMember,
  mapFrom,
  Mapper,
  MappingProfile,
  mapWith,
} from '@automapper/core';
import { GetPartnerDto } from '../../models/partner/dto/get-partner.dto';
import { Partner } from '../../models/partner/entities/partner.entity';
import { GetEserviceDto } from 'src/models/eservice/dto/get-eservice.dto';
import { Eservice } from 'src/models/eservice/entities/eservice.entity';

@Injectable()
export class PartnerProfile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        Partner,
        GetPartnerDto,
        // forMember(
        //   (destination) => destination.eservices,
        //   mapWith(GetEserviceDto, Eservice, (source) => source.eservices),
        // ),
      );
    };
  }
}