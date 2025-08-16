import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { BillingType } from './entities/billing-type.entity';
import { GetBillingTypeDto } from './dto/get-billing-type.dto';
import { BaseService } from '../../shared/repository/base.service';
import { BillTypeFilterDto } from './dto/bill-type-filter.dto';

@Injectable()
export class BillingTypeService extends BaseService<BillingType, GetBillingTypeDto> {
  protected entityClass = BillingType;
  protected dtoClass = GetBillingTypeDto;

  constructor(
    @InjectRepository(BillingType)
    private readonly billingTypeRepository: Repository<BillingType>,
    @InjectMapper() 
    readonly mapper: Mapper,
  ) {
    super(billingTypeRepository, mapper);
  }

  async findManyByUser(input:BillTypeFilterDto): Promise<GetBillingTypeDto[]>{
    return this.mapper.mapArray(await this.billingTypeRepository.find({where:{userId:input.userId},relations:['bills']}),BillingType,GetBillingTypeDto)
  }
}