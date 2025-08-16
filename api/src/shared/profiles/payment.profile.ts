import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetPaymentDto } from '../../models/payment/dto/get-payment.dto';
import { Payment } from '../../models/payment/entities/payment.entity';

@Injectable()
export class PaymentProfile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        Payment,
        GetPaymentDto,
      );
    };
  }
}