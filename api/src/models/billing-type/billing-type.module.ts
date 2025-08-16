import { Module } from '@nestjs/common';
import { BillingTypeService } from './billing-type.service';
import { BillingTypeController } from './billing-type.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BillingType } from './entities/billing-type.entity';
import { BillingTypeProfile } from '../../shared/profiles/billing-type.profile';

@Module({
  imports: [
    TypeOrmModule.forFeature([BillingType]),
  ],
  controllers: [BillingTypeController],
  providers: [BillingTypeService, BillingTypeProfile],
})
export class BillingTypeModule {}