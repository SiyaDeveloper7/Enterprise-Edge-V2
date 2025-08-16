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
import { GetEserviceDto } from '../../models/eservice/dto/get-eservice.dto';
import { Eservice } from '../../models/eservice/entities/eservice.entity';
import { Partner } from 'src/models/partner/entities/partner.entity';
import { GetPartnerDto } from 'src/models/partner/dto/get-partner.dto';
import { GetEserviceTypeDto } from 'src/models/eservice-type/dto/get-eservice-type.dto';
import { EserviceType } from 'src/models/eservice-type/entities/eservice-type.entity';

@Injectable()
export class EserviceProfile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        Eservice,
        GetEserviceDto,
        forMember(
          (destination) => destination.benefits,
          mapFrom((s) => s.benefits),
        ),
        forMember(
          (destination) => destination.partner,
          mapWith(GetPartnerDto, Partner, (source) => source.partner),
        ),
        forMember(
          (destination) => destination.eserviceType,
          mapWith(GetEserviceTypeDto, EserviceType, (source) => source.eserviceType),
        ),
      );
    };
  };
};
