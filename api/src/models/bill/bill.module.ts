import { Module } from '@nestjs/common';
import { BillService } from './bill.service';
import { BillController } from './bill.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Bill } from './entities/bill.entity';
import { BillProfile } from '../../shared/profiles/bill.profile';

@Module({
  imports: [
    TypeOrmModule.forFeature([Bill]),
  ],
  controllers: [BillController],
  providers: [BillService, BillProfile],
})
export class BillModule {}