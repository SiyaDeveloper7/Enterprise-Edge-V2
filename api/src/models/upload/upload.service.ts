import {
  HttpStatus,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { Upload } from './entities/upload.entity';
import { CreateUploadDto } from './dto/create-upload.dto';
import { UpdateUploadDto } from './dto/update-upload.dto';
import { GetUploadDto } from './dto/get-upload.dto';
import { GetUploadFilterDto } from './dto/get-upload-filter.dto';
import { FileDto, IncidentImageUploadDto } from './dto/incident-image-upload.dto';
import { CloudinaryService } from 'src/shared/cloudinary/cloudinary.service';

@Injectable()
export class UploadService {

  logger: Logger = new Logger(UploadService.name)

  constructor(
    @InjectRepository(Upload)
    private readonly uploadRepository: Repository<Upload>,
    @InjectMapper()
    private readonly mapper: Mapper,
    // private readonly s3Service: S3Service
    private readonly cloudinaryService: CloudinaryService,
  ) { }

  create = async (createUploadDto: CreateUploadDto): Promise<GetUploadDto> => {
    try {
      const result: Upload = await this.uploadRepository.save(createUploadDto);
      return this.mapper.map(
        result,
        Upload,
        GetUploadDto
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  update = async (updateUploadDto: UpdateUploadDto): Promise<GetUploadDto> => {
    try {
      const existing: Upload = await this.uploadRepository.findOne({
        where: { id: updateUploadDto.id },
      });
      if (!existing) throw new NotFoundException();
      const toUpdate: Upload = Object.assign(new Upload, existing, updateUploadDto);
      const result: Upload = await toUpdate.save();
      return this.mapper.map(
        result,
        Upload,
        GetUploadDto,
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  remove = async (id: string): Promise<GetUploadDto> => {
    try {
      const existing: Upload = await this.uploadRepository.findOneBy({ id });
      if (!existing) throw new NotFoundException();
      const result: Upload = await existing.remove();
      result.id = id;
      return this.mapper.map(
        result,
        Upload,
        GetUploadDto,
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  findOne = async (id: string): Promise<GetUploadDto> => {
    try {
      const result: Upload = await this.uploadRepository.findOneBy({ id });
      return this.mapper.map(
        result,
        Upload,
        GetUploadDto,
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  findMany = async (params: GetUploadFilterDto): Promise<GetUploadDto[]> => {
    try {
      const { incidentId } = params;
      const query = this.uploadRepository.createQueryBuilder('upload')
        .where('upload.isActive = :isActive', { isActive: true });
      if (incidentId) query.andWhere('upload.incidentId = :incidentId', { incidentId });
      const results: Upload[] = await query.getMany();
      return this.mapper.mapArray(
        results,
        Upload,
        GetUploadDto,
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  uploadIncidentImages = async (upload: IncidentImageUploadDto): Promise<number> => {
    try {
      const { incidentId, fileType, files } = upload;
  
      for (const file of files) {
        const buffer: Buffer = Buffer.from(file.base64, 'base64');
        const cloudinaryUrl = await this.cloudinaryService.uploadFile(file.base64, file.name);
        
        const uploadDto: CreateUploadDto = {
          name: file.name,
          url: cloudinaryUrl,
          incidentId: incidentId,
        };
        await this.create(uploadDto);
      }
  
      return HttpStatus.CREATED;
    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException('Error uploading incident images');
    }
  };

  // uploadIncidentImages = async (upload: IncidentImageUploadDto): Promise<number> => {
  //   try {
  //     const { incidentId, files } = upload;
  //     for (const file of files) {
  //       const url: string = await this.cloudinaryService.uploadFile(file.base64, file.name);
  
  //       const data: CreateUploadDto = {
  //         incidentId,
  //         name: file.name,
  //         url,
  //       };
  // console.log(data)
  //       await this.create(data);
  //     }

  //     return HttpStatus.CREATED;
  //   } catch (error) {
  //     this.logger.error(error);
  //     throw new InternalServerErrorException(error);
  //   }
  // };
  
};