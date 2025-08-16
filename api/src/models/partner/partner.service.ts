import { Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { Partner } from './entities/partner.entity';
import { GetPartnerDto } from './dto/get-partner.dto';
import { BaseService } from '../../shared/repository/base.service';
import { CreatePartnerDto } from './dto/create-partner.dto';
import { CloudinaryService } from 'src/shared/cloudinary/cloudinary.service';
import { UpdatePartnerDto } from './dto/update-partner.dto';

@Injectable()
export class PartnerService extends BaseService<Partner, GetPartnerDto> {
  protected entityClass = Partner;
  protected dtoClass = GetPartnerDto;
  logger: Logger = new Logger(PartnerService.name);

  constructor(
    @InjectRepository(Partner)
    private readonly partnerRepository: Repository<Partner>,
    @InjectMapper()
    readonly mapper: Mapper,
    private readonly cloudinaryService: CloudinaryService,
  ) {
    super(partnerRepository, mapper);
  }

  create = async (
    createPartnerDto: CreatePartnerDto,
  ): Promise<GetPartnerDto> => {
    try {
      if (createPartnerDto.imageUrl?.startsWith('data:')) {
        //TODO: add type
        //TODO: cater for if the imageUrl doesnt start with data
        const imageUrl = await this.cloudinaryService.uploadFile(
          createPartnerDto.imageUrl,
          `partner-${Date.now()}`
        );
        createPartnerDto.imageUrl = imageUrl;
      }

      const result: Partner = await this.partnerRepository.save(createPartnerDto);
      return this.mapper.map(result, Partner, GetPartnerDto);
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    }
  };

update = async (
  updatePartnerDto: UpdatePartnerDto,
): Promise<GetPartnerDto> => {
  try {
    const existing: Partner = await this.partnerRepository.findOne({
      where: { id: updatePartnerDto.id },
    });
    if (!existing) throw new NotFoundException();

    if (updatePartnerDto.imageUrl?.startsWith('data:')) {
      const imageUrl = await this.cloudinaryService.uploadFile(
        updatePartnerDto.imageUrl,
        `partner-${updatePartnerDto.id}-${Date.now()}`
      );
      updatePartnerDto.imageUrl = imageUrl;
    }

    const toUpdate: Partner = Object.assign(existing, updatePartnerDto);
    const result: Partner = await this.partnerRepository.save(toUpdate);

    return this.mapper.map(result, Partner, GetPartnerDto);
  } catch (error: any) {
    this.logger.error(error);
    throw new InternalServerErrorException(error);
  }
};

  async findMany(): Promise<GetPartnerDto[]> {
    try {
      const results: Partner[] = await this.partnerRepository.find();
      return this.mapper.mapArray(results, Partner, GetPartnerDto);
    } catch (exception: any) {
      throw new Error(exception);
    }
  }

  async findOne(id: string): Promise<GetPartnerDto> {
    try {
      const result: Partner = await this.partnerRepository.findOne({
        where: {
          id: id,
        },
      });
      if (!result) {
        throw new NotFoundException();
      }
      return this.mapper.map(result, Partner, GetPartnerDto);
    } catch (exception: any) {
      throw new Error(exception);
    }
  }

  async findPartnersByEserviceType(eserviceTypeId: string): Promise<GetPartnerDto[]> {
  try {
    const partners = await this.partnerRepository
      .createQueryBuilder('partner')
      .distinct(true)
      .innerJoin('partner.eservices', 'eservice')
      .where('eservice.eserviceTypeId = :eserviceTypeId', { eserviceTypeId })
      .getMany();

    return this.mapper.mapArray(partners, Partner, GetPartnerDto);
  } catch (error) {
    throw new InternalServerErrorException(error);
  }
}

}