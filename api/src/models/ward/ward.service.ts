import {
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { Ward } from './entities/ward.entity';
import { CreateWardDto } from './dto/create-ward.dto';
import { UpdateWardDto } from './dto/update-ward.dto';
import { GetWardDto } from './dto/get-ward.dto';
import { Subregion } from '../sub-region/entities/sub-region.entity';

@Injectable()
export class WardService {
  private readonly logger = new Logger(WardService.name);

  constructor(
    @InjectRepository(Ward)
    private readonly wardRepository: Repository<Ward>,
    @InjectRepository(Subregion)
    private readonly subregionRepository: Repository<Subregion>,
    @InjectMapper()
    private readonly mapper: Mapper,
  ) {}

  async create(dto: CreateWardDto): Promise<GetWardDto> {
    try {
      const subregion = await this.subregionRepository.findOneBy({ id: dto.subregionId });
      if (!subregion) throw new NotFoundException('Subregion not found');

      const ward = this.wardRepository.create({
        name: dto.name,
        subregion,
      });

      const saved = await this.wardRepository.save(ward);
      return this.mapper.map(saved, Ward, GetWardDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  async update(dto: UpdateWardDto): Promise<GetWardDto> {
    try {
      const existing = await this.wardRepository.findOne({
        where: { id: dto.id },
        relations: ['subregion'],
      });
      if (!existing) throw new NotFoundException('Ward not found');

      existing.name = dto.name;

      if (dto.subregionId && dto.subregionId !== existing.subregion?.id) {
        const subregion = await this.subregionRepository.findOneBy({ id: dto.subregionId });
        if (!subregion) throw new NotFoundException('Subregion not found');
        existing.subregion = subregion;
      }

      const saved = await this.wardRepository.save(existing);
      return this.mapper.map(saved, Ward, GetWardDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  async remove(id: string): Promise<GetWardDto> {
    try {
      const existing = await this.wardRepository.findOneBy({ id });
      if (!existing) throw new NotFoundException('Ward not found');
      await this.wardRepository.remove(existing);
      return this.mapper.map(existing, Ward, GetWardDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  async findOne(id: string): Promise<GetWardDto> {
    try {
      const result = await this.wardRepository.findOne({
        where: { id },
        relations: ['subregion', 'votingDistricts'],
      });
      if (!result) throw new NotFoundException('Ward not found');
      return this.mapper.map(result, Ward, GetWardDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  async findMany(): Promise<GetWardDto[]> {
    try {
      const results = await this.wardRepository.find({
        relations: ['subregion', 'votingDistricts'],
      });
      return this.mapper.mapArray(results, Ward, GetWardDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  async findBySubregion(subregionId: string): Promise<GetWardDto[]> {
    try {
      const results = await this.wardRepository.find({
        where: { subregion: { id: subregionId } },
        relations: ['subregion'],
      });
      return this.mapper.mapArray(results, Ward, GetWardDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }
}
