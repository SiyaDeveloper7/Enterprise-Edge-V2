import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { Indigent } from './entities/indigent.entity';
import { GetIndigentDto } from './dto/get-indigent.dto';
import { BaseService } from '../../shared/repository/base.service';

@Injectable()
export class IndigentService extends BaseService<Indigent, GetIndigentDto> {
  protected entityClass = Indigent;
  protected dtoClass = GetIndigentDto;

  constructor(
    @InjectRepository(Indigent)
    private readonly indigentRepository: Repository<Indigent>,
    @InjectMapper()
    readonly mapper: Mapper,
  ) {
    super(indigentRepository, mapper);
  }

  async findManyBySubregionId(subregionId: string): Promise<GetIndigentDto[]> {
    try {
      return this.mapper.mapArray(await this.indigentRepository.find({ where: { subregionId } }), Indigent, GetIndigentDto);
    } catch (error) {
      throw new InternalServerErrorException(error)
    }
  }
}