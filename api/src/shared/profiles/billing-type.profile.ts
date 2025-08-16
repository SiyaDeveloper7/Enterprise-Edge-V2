import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  forMember,
  mapFrom,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetBillingTypeDto } from '../../models/billing-type/dto/get-billing-type.dto';
import { BillingType } from '../../models/billing-type/entities/billing-type.entity';

@Injectable()
export class BillingTypeProfile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        BillingType,
        GetBillingTypeDto,
        forMember((destination: GetBillingTypeDto) => 
          destination.bills, mapFrom((source: BillingType) => source.bills)),
      );
    };
  };

};