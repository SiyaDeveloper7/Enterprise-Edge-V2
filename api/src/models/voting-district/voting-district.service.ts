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
import { VotingDistrict } from './entities/voting-district.entity';
import { CreateVotingDistrictDto } from './dto/create-voting-district.dto';
import { UpdateVotingDistrictDto } from './dto/update-voting-district.dto';
import { GetVotingDistrictDto } from './dto/get-voting-district.dto';
import { Ward } from '../ward/entities/ward.entity';

@Injectable()
export class VotingDistrictService {
  private readonly logger = new Logger(VotingDistrictService.name);

  constructor(
    @InjectRepository(VotingDistrict)
    private readonly votingDistrictRepository: Repository<VotingDistrict>,
    @InjectRepository(Ward)
    private readonly wardRepository: Repository<Ward>,
    @InjectMapper()
    private readonly mapper: Mapper,
  ) {}

  async create(dto: CreateVotingDistrictDto): Promise<GetVotingDistrictDto> {
    try {
      const ward = await this.wardRepository.findOneBy({ id: dto.wardId });
      if (!ward) throw new NotFoundException('Ward not found');

      const votingDistrict = this.votingDistrictRepository.create({
        name: dto.name,
        code: dto.code,
        ward,
      });

      const saved = await this.votingDistrictRepository.save(votingDistrict);
      return this.mapper.map(saved, VotingDistrict, GetVotingDistrictDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  async update(dto: UpdateVotingDistrictDto): Promise<GetVotingDistrictDto> {
    try {
      const existing = await this.votingDistrictRepository.findOne({
        where: { id: dto.id },
        relations: ['ward'],
      });
      if (!existing) throw new NotFoundException('Voting District not found');

      existing.name = dto.name;
      existing.code = dto.code;

      if (dto.wardId && dto.wardId !== existing.ward?.id) {
        const ward = await this.wardRepository.findOneBy({ id: dto.wardId });
        if (!ward) throw new NotFoundException('Ward not found');
        existing.ward = ward;
      }

      const saved = await this.votingDistrictRepository.save(existing);
      return this.mapper.map(saved, VotingDistrict, GetVotingDistrictDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  async remove(id: string): Promise<GetVotingDistrictDto> {
    try {
      const existing = await this.votingDistrictRepository.findOneBy({ id });
      if (!existing) throw new NotFoundException('Voting District not found');
      await this.votingDistrictRepository.remove(existing);
      return this.mapper.map(existing, VotingDistrict, GetVotingDistrictDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  async findOne(id: string): Promise<GetVotingDistrictDto> {
    try {
      const result = await this.votingDistrictRepository.findOne({
        where: { id },
        relations: ['ward'],
      });
      if (!result) throw new NotFoundException('Voting District not found');
      return this.mapper.map(result, VotingDistrict, GetVotingDistrictDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  async findMany(): Promise<GetVotingDistrictDto[]> {
    try {
      const results = await this.votingDistrictRepository.find({
        relations: ['ward'],
      });
      return this.mapper.mapArray(results, VotingDistrict, GetVotingDistrictDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  async findByWard(wardId: string): Promise<GetVotingDistrictDto[]> {
    try {
      const results = await this.votingDistrictRepository.find({
        where: { ward: { id: wardId } },
        relations: ['ward'],
      });
      return this.mapper.mapArray(results, VotingDistrict, GetVotingDistrictDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }
}
