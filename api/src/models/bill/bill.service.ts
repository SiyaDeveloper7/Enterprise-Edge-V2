import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { Bill } from './entities/bill.entity';
import { GetBillDto } from './dto/get-bill.dto';
import { BaseService } from '../../shared/repository/base.service';
import { BillStatusEnum } from 'src/shared/enums/bill-status.enum';
import { UpdateBillDto } from './dto/update-bill.dto';

@Injectable()
export class BillService extends BaseService<Bill, GetBillDto> {
  protected entityClass = Bill;
  protected dtoClass = GetBillDto;

  constructor(
    @InjectRepository(Bill)
    private readonly billRepository: Repository<Bill>,
    @InjectMapper() 
    readonly mapper: Mapper,
  ) {
    super(billRepository, mapper);
  }

  async transactionResult(input: any): Promise<void> {
    try {
      const bill = await this.findOne(input?.m_payment_id);
      if (!bill) return;

      if(input?.payment_status =='COMPLETE') 
        bill.status = BillStatusEnum.Paid;
      await this.billRepository.save(bill as Bill);
    } catch (error) {
      console.log(error)
      throw new InternalServerErrorException();
    }
  }
}