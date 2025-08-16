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
import { Region } from './entities/region.entity';
import { Province } from 'src/models/province/entities/province.entity';
import { CreateRegionDto } from './dto/create-region.dto';
import { UpdateRegionDto } from './dto/update-region.dto';
import { GetRegionDto } from './dto/get-region.dto';
import { BaseService } from 'src/shared/repository/base.service';
import { GetRegionFilterDto } from './dto/get-region-filter.dto';
import { Incident } from '../incident/entities/incident.entity';

@Injectable()
export class RegionService extends BaseService<Region, GetRegionDto>{
  protected entityClass = Region;
  protected dtoClass = GetRegionDto;
  logger: Logger = new Logger(RegionService.name);

  constructor(
    @InjectRepository(Region)
    private readonly regionRepository: Repository<Region>,
    @InjectRepository(Province)
    private readonly provinceRepository: Repository<Province>,
    @InjectRepository(Incident)
    private readonly incidentRepository: Repository<Incident>,
    @InjectMapper()
    readonly mapper: Mapper,
  ) {
    super(regionRepository, mapper);
  }

  create = async (
    dto: CreateRegionDto,
  ): Promise<GetRegionDto> => {
    try {
      const province = await this.provinceRepository.findOneBy({ id: dto.provinceId });
      if (!province) throw new NotFoundException('Province not found');

      const region = this.regionRepository.create({
        name: dto.name,
        province,
      });

      const saved = await this.regionRepository.save(region);
      return this.mapper.map(saved, Region, GetRegionDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  };

  update = async (
    dto: UpdateRegionDto,
  ): Promise<GetRegionDto> => {
    try {
      const existing = await this.regionRepository.findOne({
        where: { id: dto.id },
        relations: ['province'],
      });
      if (!existing) throw new NotFoundException('Region not found');

      existing.name = dto.name;

      if (dto.provinceId && String(dto.provinceId) !== String(existing.province?.id)) {
        const province = await this.provinceRepository.findOneBy({ id: dto.provinceId });
        if (!province) throw new NotFoundException('Province not found');
        existing.province = province;
      }

      const saved = await this.regionRepository.save(existing);
      return this.mapper.map(saved, Region, GetRegionDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  };

  remove = async (id: string): Promise<GetRegionDto> => {
    try {
      const existing = await this.regionRepository.findOneBy({ id });
      if (!existing) throw new NotFoundException('Region not found');
      await this.regionRepository.remove(existing);
      return this.mapper.map(existing, Region, GetRegionDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  };

  findOne = async (id: string): Promise<GetRegionDto> => {
    try {
      const result = await this.regionRepository.findOne({
        where: { id },
        relations: ['province', 'subregions'],
      });
      if (!result) throw new NotFoundException('Region not found');
      return this.mapper.map(result, Region, GetRegionDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  };

  findMany = async (): Promise<GetRegionDto[]> => {
    try {
      const results = await this.regionRepository.find({
        relations: ['province', 'subregions'],
      });
      return this.mapper.mapArray(results, Region, GetRegionDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  };

  findByProvince = async (provinceId: string): Promise<GetRegionDto[]> => {
    try {
      const results = await this.regionRepository.find({
        where: { province: { id: provinceId } },
        relations: ['province', 'subregions'],
      });
      const mapped = this.mapper.mapArray(results, Region, GetRegionDto);
      for (const region of mapped) {
        region.totalSubregions = region.subregions?.length ?? 0;
      }
  
      return mapped;
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  };

  filterMany = async (params: GetRegionFilterDto): Promise<GetRegionDto[]> => {
    try {
      const { provinceId, name, countIncidents, isActive, getProvince } = params;
      const query = this.regionRepository.createQueryBuilder('region')
      .where('region.isActive = :isActive', { isActive });
      if(getProvince) query.leftJoinAndSelect('region.province', 'province'); 
      if(provinceId) query.andWhere('region.provinceId = :provinceId', { provinceId });
      if(name) query.andWhere('region.name LIKE :name', { name: `%${name}%` });
      let regions: GetRegionDto[] = await this.mapper.mapArrayAsync(await query.getMany(), Region, GetRegionDto);
      if(countIncidents) regions = await this.countIncidents(regions);
      return regions;
    } catch (error) {}
  };

  private readonly countIncidents = async (regions: GetRegionDto[]): Promise<GetRegionDto[]> => {
    try {
      for (let i = 0; i < regions.length; i++) {
        regions[i].totalIncidents = await this.incidentRepository.createQueryBuilder('incident')
          .leftJoin('incident.subregion', 'subregion')
          .leftJoin('subregion.region', 'region')
          .where('region.id = :regionId', { regionId: regions[i].id })
          .getCount();
      };
      return regions;
    } catch (error) {
      this.logger.log(error);
      throw new InternalServerErrorException(error);
    }
  };
}
