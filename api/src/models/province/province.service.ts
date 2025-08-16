import {
  Injectable,
  InternalServerErrorException,
  Logger,
  OnModuleInit,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { Mapper } from '@automapper/core';
import { Province } from './entities/province.entity';
import { GetProvinceDto } from './dto/get-province.dto';
import { BaseService } from '../../shared/repository/base.service';
import { UpdateProvinceDto } from './dto/update-province.dto';
import { Incident } from '../incident/entities/incident.entity';
import { GetProvinceFilterDto } from './dto/get-province-filter.dto';

@Injectable()
export class ProvinceService extends BaseService<Province, GetProvinceDto>{
  protected entityClass = Province;
  protected dtoClass = GetProvinceDto;
  logger: Logger = new Logger(ProvinceService.name);
  
  constructor(
    @InjectRepository(Province)
    private readonly provinceRepository: Repository<Province>,
    @InjectRepository(Incident)
    private readonly incidentRepository: Repository<Incident>,
    @InjectMapper()
    readonly mapper: Mapper,
  ) {
    super(provinceRepository, mapper);
  }

  async findMany(): Promise<GetProvinceDto[]> {
    try {
      const provinces = await this.provinceRepository.find();
      return this.mapper.mapArray(provinces, Province, GetProvinceDto);
    } catch (error: any) {
      this.logger.error(error.message || error);
      throw new InternalServerErrorException(error);
    }
  };

  // filterMany = async (params: GetProvinceFilterDto): Promise<GetProvinceDto[]> => {
  //   try {
  //     const { countIncidents } = params;
  //     let provinces: GetProvinceDto[] = await this.mapper.mapArrayAsync(await this.provinceRepository.find(), Province, GetProvinceDto)
  //     if (countIncidents) provinces = await this.countIncidents(provinces);
  //     return provinces;
  //   } catch (error) {
  //     this.logger.error(error);
  //     throw new InternalServerErrorException(error);
  //   }
  // };

  private readonly countIncidents = async (provinces: GetProvinceDto[]): Promise<GetProvinceDto[]> => {
    try {
      for (let i = 0; i < provinces.length; i++) {
        provinces[i].totalIncidents = await this.incidentRepository.createQueryBuilder('incident')
          .leftJoin('incident.subregion', 'subregion')
          .leftJoin('subregion.region', 'region')
          .leftJoin('region.province', 'province')
          .where('province.id = :provinceId', { provinceId: provinces[i].id })
          .getCount();
      };
      return provinces;
    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    }
  };

    filterMany = async (params: GetProvinceFilterDto): Promise<GetProvinceDto[]> => {
    try {
      const { isActive, provinceId, getRegions, countRegionSubregions, countRegions } = params;
      const query: SelectQueryBuilder<Province> = this.provinceRepository.createQueryBuilder('province')
        .where('province.isActive = :isActive', { isActive });
      if (provinceId) query.andWhere('province.id = :provinceId', { provinceId });
      if (getRegions) query.leftJoinAndSelect('province.regions', 'regions');
      if (countRegions && !getRegions) {
        query.leftJoin('province.regions', 'regions');
        query.loadRelationCountAndMap('province.totalRegions', 'province.regions');
      };
      if (countRegions && getRegions) query.loadRelationCountAndMap('province.totalRegions', 'province.regions');
      if (countRegionSubregions && !getRegions) {
        query.leftJoin('province.regions', 'regions');
        query.loadRelationCountAndMap('regions.totalMunicipalities', 'regions.municipalities');
      };
      if (countRegionSubregions && getRegions) query.loadRelationCountAndMap('regions.totalMunicipalities', 'regions.municipalities');;
      const results: Province[] = await query.getMany();
      return this.mapper.mapArray(
        results,
        Province,
        GetProvinceDto,
      );
    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };
}
