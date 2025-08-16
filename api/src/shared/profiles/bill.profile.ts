import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetBillDto } from '../../models/bill/dto/get-bill.dto';
import { Bill } from '../../models/bill/entities/bill.entity';

@Injectable()
export class BillProfile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        Bill,
        GetBillDto,
      );
    };
  };

};