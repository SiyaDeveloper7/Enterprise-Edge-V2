import { Module } from '@nestjs/common';
import { PurchaseEServiceService } from './purchase-e-service.service';
import { PurchaseEServiceController } from './purchase-e-service.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PurchaseEService } from './entities/purchase-e-service.entity';
import { PurchaseEServiceProfile } from '../../shared/profiles/purchase-e-service.profile';

@Module({
  imports: [
    TypeOrmModule.forFeature([PurchaseEService]),
  ],
  controllers: [PurchaseEServiceController],
  providers: [PurchaseEServiceService, PurchaseEServiceProfile],
})
export class PurchaseEServiceModule {}