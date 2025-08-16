import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { HouseHoldOccupant } from './entities/house-hold-occupant.entity';
import { GetHouseHoldOccupantDto } from './dto/get-house-hold-occupant.dto';
import { BaseService } from '../../shared/repository/base.service';

@Injectable()
export class HouseHoldOccupantService extends BaseService<HouseHoldOccupant, GetHouseHoldOccupantDto> {
  protected entityClass = HouseHoldOccupant;
  protected dtoClass = GetHouseHoldOccupantDto;

  constructor(
    @InjectRepository(HouseHoldOccupant)
    private readonly houseHoldOccupantRepository: Repository<HouseHoldOccupant>,
    @InjectMapper()
    readonly mapper: Mapper,
  ) {
    super(houseHoldOccupantRepository, mapper);
  }
  async findManyByIndigentId(indigentId: string): Promise<GetHouseHoldOccupantDto[]> {
    try {
      return this.mapper.mapArray(await this.houseHoldOccupantRepository.find({ where: { indigentId } }), HouseHoldOccupant, GetHouseHoldOccupantDto);
    } catch (error) {

    }
  }
}