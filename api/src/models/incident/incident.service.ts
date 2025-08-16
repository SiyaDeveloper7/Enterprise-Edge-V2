import {
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Like, Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { Incident } from './entities/incident.entity';
import { CreateIncidentDto } from './dto/create-incident.dto';
import { GetIncidentDto } from './dto/get-incident.dto';
import { GetIncidentFilterDto } from './dto/get-incident-filter.dto';
import { IncidentStatusEnum } from './enums/incident-status.enum';
import { ReferenceEnum } from 'src/shared/enums/reference.enum';
import { generateReference } from 'src/shared/utils/util.helper';
import { UploadService } from '../upload/upload.service';

@Injectable()
export class IncidentService {

  logger: Logger = new Logger(IncidentService.name)

  constructor(
    @InjectRepository(Incident)
    private readonly incidentRepository: Repository<Incident>,
    @InjectMapper()
    private readonly mapper: Mapper,
    private readonly uploadService: UploadService,
  ) { }

  create = async (createIncidentDto: CreateIncidentDto): Promise<GetIncidentDto> => {
    try {
      const newIncident = this.incidentRepository.create(createIncidentDto);
      const lastIncident: Incident[] = await this.incidentRepository.createQueryBuilder('incident')
        .orderBy('incident.created_at', 'DESC')
        .take(1)
        .getMany();
      newIncident.reference = generateReference(ReferenceEnum.INCIDENT, lastIncident.length > 0 ? lastIncident[0].reference : null);
      const result: Incident = await newIncident.save();
      return this.mapper.map(
        result,
        Incident,
        GetIncidentDto
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  updateStatus = async (id: string, status: IncidentStatusEnum): Promise<GetIncidentDto> => {
    try {
      const existing: Incident = await this.incidentRepository.findOneBy({ id });
      if (!existing) throw new NotFoundException();
      existing.status = status;
      const result: Incident = await existing.save();
      return this.mapper.map(
        result,
        Incident,
        GetIncidentDto,
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };


  remove = async (id: string): Promise<GetIncidentDto> => {
    try {
      const existing: Incident = await this.incidentRepository.findOneBy({ id });
      if (!existing) throw new NotFoundException();
      const result: Incident = await existing.remove();
      result.id = id;
      return this.mapper.map(
        result,
        Incident,
        GetIncidentDto,
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  findOne = async (id: string): Promise<GetIncidentDto> => {
    try {
      const result: Incident = await this.incidentRepository.findOne({
        where: { id },
        relations: ['user', 'uploads', 'subregion']
      });
      return this.mapper.map(
        result,
        Incident,
        GetIncidentDto,
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  findMany = async (params: GetIncidentFilterDto): Promise<GetIncidentDto[]> => {
    try {
      const { searchValue, countImages, isActive, subregionId, userId, getSubregion } = params;
      const query = this.incidentRepository.createQueryBuilder('incident')
        .where('incident.isActive = :isActive', { isActive })
        .leftJoinAndSelect('incident.user', 'user')
      if (userId) query.andWhere('incident.userId = :userId', { userId });
      if (searchValue) {
        query.andWhere(`
            user.firstName like :searchValue 
            or user.lastName like :searchValue 
            or incident.reference like :searchValue
          `, { searchValue: `%${searchValue}%` });
      };
      if (subregionId) query.andWhere('incident.subregionId = :subregionId', { subregionId });
      if (countImages) {
        query.leftJoin('incident.uploads', 'uploads');
        query.loadRelationCountAndMap('incident.totalImages', 'incident.uploads');
      };
      if(getSubregion) query.leftJoinAndSelect('incident.subregion', 'subregion');
      const results: Incident[] = await query.getMany();
      return this.mapper.mapArray(
        results,
        Incident,
        GetIncidentDto,
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

};