import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { PurchaseEService } from './entities/purchase-e-service.entity';
import { GetPurchaseEServiceDto } from './dto/get-purchase-e-service.dto';
import { BaseService } from '../../shared/repository/base.service';
import { CreatePurchaseEServiceDto } from './dto/create-purchase-e-service.dto';

@Injectable()
export class PurchaseEServiceService extends BaseService<PurchaseEService, GetPurchaseEServiceDto> {
  protected entityClass = PurchaseEService;
  protected dtoClass = GetPurchaseEServiceDto;

  constructor(
    @InjectRepository(PurchaseEService)
    private readonly purchaseEServiceRepository: Repository<PurchaseEService>,
    @InjectMapper()
    readonly mapper: Mapper,
  ) {
    super(purchaseEServiceRepository, mapper);
  }

    async create(createDto: CreatePurchaseEServiceDto): Promise<GetPurchaseEServiceDto> {
    try {
      const result: PurchaseEService = await this.purchaseEServiceRepository.save(createDto);
      return this.mapper.map(result, PurchaseEService, GetPurchaseEServiceDto);
    } catch (exception) {
      throw new Error(exception);
    }
  }


    async findMany(): Promise<GetPurchaseEServiceDto[]> {
    try {
      const results: PurchaseEService[] = await this.purchaseEServiceRepository.find();
      return this.mapper.mapArray(results, PurchaseEService, GetPurchaseEServiceDto);
    } catch (exception: any) {
      throw new Error(exception);
    }
  }

  async findOne(id: string): Promise<GetPurchaseEServiceDto> {
    try {
      const result: PurchaseEService = await this.purchaseEServiceRepository.findOne({
        where: {
          id: id,
        },
      });
      if (!result) {
        throw new NotFoundException();
      }
      return this.mapper.map(result, PurchaseEService, GetPurchaseEServiceDto);
    } catch (exception: any) {
      throw new Error(exception);
    }
  }
}