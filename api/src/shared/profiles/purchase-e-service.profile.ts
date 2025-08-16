import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetPurchaseEServiceDto } from '../../models/purchase-e-service/dto/get-purchase-e-service.dto';
import { PurchaseEService } from '../../models/purchase-e-service/entities/purchase-e-service.entity';

@Injectable()
export class PurchaseEServiceProfile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        PurchaseEService,
        GetPurchaseEServiceDto,
      );
    };
  }
}