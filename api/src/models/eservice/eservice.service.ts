import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { Eservice } from './entities/eservice.entity';
import { GetEserviceDto } from './dto/get-eservice.dto';
import { BaseService } from '../../shared/repository/base.service';
import { CreateEserviceDto } from './dto/create-eservice.dto';
import { Partner } from '../partner/entities/partner.entity';
import { EserviceType } from '../eservice-type/entities/eservice-type.entity';

@Injectable()
export class EserviceService extends BaseService<Eservice, GetEserviceDto> {
  protected entityClass = Eservice;
  protected dtoClass = GetEserviceDto;
  logger: Logger = new Logger(EserviceService.name);

  constructor(
    @InjectRepository(Eservice)
    private readonly eserviceRepository: Repository<Eservice>,
    @InjectRepository(Partner)
    private readonly partnerRepository: Repository<Partner>,
    @InjectRepository(EserviceType)
    private readonly eserviceTypeRepository: Repository<EserviceType>,
    @InjectMapper()
    readonly mapper: Mapper,
  ) {
    super(eserviceRepository, mapper);
  }

  create = async (createEserviceDto: CreateEserviceDto): Promise<GetEserviceDto> => {
    try {
      const eservice = this.repository.create(createEserviceDto) as Eservice;

      if (createEserviceDto.partnerId) {
        const partner = await this.partnerRepository.findOne({
          where: { id: createEserviceDto.partnerId },
        });
        if (!partner) {
          throw new Error(`Partner with id ${createEserviceDto.partnerId} not found`);
        }
        eservice.partner = partner;
      }

      if (createEserviceDto.eserviceTypeId) {
        const eserviceType = await this.eserviceTypeRepository.findOne({
          where: { id: createEserviceDto.eserviceTypeId },
        });
        if (!eserviceType) throw new Error(`EserviceType with id ${createEserviceDto.eserviceTypeId} not found`);
        eservice.eserviceType = eserviceType;
      }

      const result = await this.repository.save(eservice);
      return this.mapper.map(result, Eservice, GetEserviceDto);
    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    }
  };

  findOne = async (id: string): Promise<GetEserviceDto> => {
    try {
      const result: Eservice = await this.eserviceRepository.findOne({
        where: { id },
        relations: ['partner, eserviceType'],
      });
      return this.mapper.map(result, Eservice, GetEserviceDto);
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    }
  };

  findMany = async (): Promise<GetEserviceDto[]> => {
    try {
      const results: Eservice[] = await this.eserviceRepository.find({
        relations: ['partner', 'eserviceType'],
      });
      return this.mapper.mapArray(results, Eservice, GetEserviceDto);
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    }
  };

  findByName = async (name: string): Promise<GetEserviceDto> => {
    try {
      const service: Eservice = await this.eserviceRepository.findOne({
        where: {
          name,
        },
      });
      return this.mapper.map(
        service,
        Eservice,
        GetEserviceDto,
      );
    } catch (exception: any) {
      throw new InternalServerErrorException(exception);
    }
  };

  async findEservicesByPartnerAndType(
    partnerId: string,
    eserviceTypeId: string
  ): Promise<GetEserviceDto[]> {
    try {
      const eservices = await this.repository
        .createQueryBuilder('eservice')
        .leftJoinAndSelect('eservice.partner', 'partner')
        .leftJoinAndSelect('eservice.eserviceType', 'eserviceType')
        .where('eservice.partnerId = :partnerId', { partnerId })
        .andWhere('eservice.eserviceTypeId = :eserviceTypeId', { eserviceTypeId })
        .getMany();

      return this.mapper.mapArray(eservices, Eservice, GetEserviceDto);
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }

  async findPurchasedByUser(userId: string): Promise<GetEserviceDto[]> {
    try {
      const purchased = await this.eserviceRepository
        .createQueryBuilder('eservice')
        .innerJoin('eservice.purchaseEServices', 'purchase')
        .where('purchase.userId = :userId', { userId })
        .leftJoinAndSelect('eservice.partner', 'partner')
        .leftJoinAndSelect('eservice.eserviceType', 'eserviceType')
        .getMany();

      return this.mapper.mapArray(purchased, Eservice, GetEserviceDto);
    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    }
  }
}
