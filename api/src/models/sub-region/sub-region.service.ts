import {
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { Mapper } from '@automapper/core';
import { Region } from '../region/entities/region.entity';
import { CreateSubregionDto } from './dto/create-sub-region.dto';
import { GetSubregionDto } from './dto/get-sub-region.dto';
import { UpdateSubregionDto } from './dto/update-sub-region.dto';
import { Subregion } from './entities/sub-region.entity';
import { User } from '../user/entities/user.entity';
import { BaseService } from 'src/shared/repository/base.service';
import { GetSubregionFilterDto } from './dto/get-sub-region-filter.dto';
import { GetUserDto } from '../user/dto/get-user.dto';

@Injectable()
export class SubregionService extends BaseService<Subregion, GetSubregionDto>{
  public logger: Logger = new Logger(SubregionService.name);
  protected entityClass = Subregion;
  protected dtoClass = GetSubregionDto;


  constructor(
    @InjectRepository(Subregion)
    private readonly subregionRepository: Repository<Subregion>,
    @InjectRepository(Region)
    private readonly regionRepository: Repository<Region>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectMapper()
    readonly mapper: Mapper,
  ) {
    super(subregionRepository, mapper);
  }

  async create(dto: CreateSubregionDto): Promise<GetSubregionDto> {
    try {
      const region = await this.regionRepository.findOneBy({ id: dto.regionId });
      if (!region) throw new NotFoundException('Region not found');

      const subregion = this.subregionRepository.create({
        name: dto.name,
        region,
      });

      const saved = await this.subregionRepository.save(subregion);
      return this.mapper.map(saved, Subregion, GetSubregionDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  async update(dto: UpdateSubregionDto): Promise<GetSubregionDto> {
    try {
      const existing = await this.subregionRepository.findOne({
        where: { id: dto.id },
        relations: ['region'],
      });
      if (!existing) throw new NotFoundException('Subregion not found');

      existing.name = dto.name;

      if (dto.regionId && dto.regionId !== existing.region?.id) {
        const region = await this.regionRepository.findOneBy({ id: dto.regionId });
        if (!region) throw new NotFoundException('Region not found');
        existing.region = region;
      }

      const saved = await this.subregionRepository.save(existing);
      return this.mapper.map(saved, Subregion, GetSubregionDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  async remove(id: string): Promise<GetSubregionDto> {
    try {
      const existing = await this.subregionRepository.findOneBy({ id });
      if (!existing) throw new NotFoundException('Subregion not found');
      await this.subregionRepository.remove(existing);
      return this.mapper.map(existing, Subregion, GetSubregionDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  async findOne(id: string): Promise<GetSubregionDto> {
    try {
      const result = await this.subregionRepository.findOne({
        where: { id },
        relations: ['region', 'wards'],
      });
      if (!result) throw new NotFoundException('Subregion not found');
      return this.mapper.map(result, Subregion, GetSubregionDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  async findMany(): Promise<GetSubregionDto[]> {
    try {
      const results = await this.subregionRepository.find({
        relations: ['region', 'wards'],
      });
      return this.mapper.mapArray(results, Subregion, GetSubregionDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  async findByRegion(regionId: string): Promise<GetSubregionDto[]> {
    try {
      const results = await this.subregionRepository.find({
        where: { region: { id: regionId } },
        relations: ['region'],
      });
      return this.mapper.mapArray(results, Subregion, GetSubregionDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  }

  getByProvince = async (provinceId: string): Promise<GetSubregionDto[]> => {
    try {
      const query: SelectQueryBuilder<Subregion> = this.repository.createQueryBuilder('subregion')
        .where('province.id = :provinceId', { provinceId })
        .leftJoin('subregion.region', 'region')
        .leftJoin('region.province', 'province');
      const results: Subregion[] = await query.getMany();
      return this.mapper.mapArray(
        results,
        Subregion,
        GetSubregionDto,
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  filterMany = async (params?: GetSubregionFilterDto): Promise<GetSubregionDto[]> => {
    try {
      const { isActive, name, isMobile, regionId, subregionId, countIncidents, countIncidentImages, getIncidents, getUser, getRegion } = params;
      const query: SelectQueryBuilder<Subregion> = this.repository.createQueryBuilder('subregion')
        .where('subregion.isActive = :isActive', { isActive });
      if (getRegion) query.leftJoinAndSelect('subregion.region', 'region');
      if (isMobile && !name) return [];
      if (name) query.andWhere('subregion.name like :name', { name: `%${name}%` });
      if (regionId) query.andWhere('subregion.regionId = :regionId', { regionId });
      if (subregionId) query.andWhere('subregion.id = :subregionId', { subregionId });
      if (getIncidents) query.leftJoinAndSelect('subregion.incidents', 'incidents');
      if (countIncidentImages && !getIncidents) {
        query.leftJoin('subregion.incidents', 'incidents');
        query.loadRelationCountAndMap('incidents.totalImages', 'incidents.uploads');
      };
      if (countIncidentImages && getIncidents) query.loadRelationCountAndMap('incidents.totalImages', 'incidents.uploads');
      if (countIncidents && !getIncidents) {
        query.leftJoin('subregion.incidents', 'incidents');
        query.loadRelationCountAndMap('incidents.totalIncidents', 'subregion.incidents');
      };
      if (countIncidents && getIncidents) query.loadRelationCountAndMap('incidents.totalIncidents', 'subregion.incidents');
      if (getUser && !getIncidents) {
        query.leftJoinAndSelect('subregion.incidents', 'incidents');
        query.leftJoinAndSelect('incidents.user', 'user');
      };
      if (getUser && getIncidents) query.leftJoinAndSelect('incidents.user', 'user');
      const results: Subregion[] = await query.getMany();
      return this.mapper.mapArray(
        results,
        Subregion,
        GetSubregionDto,
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  getEServiceApplications = async (
    subregionId: string,
  ): Promise<GetUserDto[]> => {
    try {
      const users: User[] = await this.userRepository.find({
        where: {
          subregionId,
        },
        relations: ['eservices'],
      });
      const appliedUsers: User[] = users.filter((user) => user.eservices.length > 0);
      return this.mapper.mapArray(
          appliedUsers,
          User,
          GetUserDto
      );
    } catch (exception: any) {
      throw new InternalServerErrorException(exception);
    }
  }
}
