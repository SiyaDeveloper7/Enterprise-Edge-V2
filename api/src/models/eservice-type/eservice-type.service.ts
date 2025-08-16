import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { EserviceType } from './entities/eservice-type.entity';
import { GetEserviceTypeDto } from './dto/get-eservice-type.dto';
import { BaseService } from '../../shared/repository/base.service';

@Injectable()
export class EserviceTypeService extends BaseService<EserviceType, GetEserviceTypeDto> {
  protected entityClass = EserviceType;
  protected dtoClass = GetEserviceTypeDto;

  constructor(
    @InjectRepository(EserviceType)
    private readonly eserviceTypeRepository: Repository<EserviceType>,
    @InjectMapper()
    readonly mapper: Mapper,
  ) {
    super(eserviceTypeRepository, mapper);
  }
}