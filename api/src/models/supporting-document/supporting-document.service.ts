import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { Mapper } from '@automapper/core';
import { SupportingDocument } from './entities/supporting-document.entity';
import { GetSupportingDocumentDto } from './dto/get-supporting-document.dto';
import { BaseService } from '../../shared/repository/base.service';
import { CreateSupportingDocumentDto } from './dto/create-supporting-document.dto';
import { S3Service } from 'src/shared/aws/s3.service';
import { CloudinaryService } from 'src/shared/cloudinary/cloudinary.service';

@Injectable()
export class SupportingDocumentService extends BaseService<SupportingDocument, GetSupportingDocumentDto> {
  protected entityClass = SupportingDocument;
  protected dtoClass = GetSupportingDocumentDto;

  constructor(
    @InjectRepository(SupportingDocument)
    private readonly supportingDocumentRepository: Repository<SupportingDocument>,
    @InjectMapper()
    readonly mapper: Mapper,
    private readonly s3Service: S3Service,
    private readonly cloudinaryService: CloudinaryService,
  ) {
    super(supportingDocumentRepository, mapper);
  }

  async createDocuments(createDto: CreateSupportingDocumentDto[]): Promise<void> {
    try {
      for (const doc of createDto) {
        if (!doc.document) {
          console.log(`Missing base64 document for: ${doc.name}`);
          continue;
        }
      
        const url = await this.cloudinaryService.uploadFile(doc.document, doc.name);
        doc.document = null;
        doc.url = url;
        await this.supportingDocumentRepository.save(doc);
      }
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }

  async findManyByIndigentId(indigentId: string): Promise<GetSupportingDocumentDto[]> {
    try {
      return this.mapper
      .mapArray(await this.supportingDocumentRepository
      .find({ where: {indigentId } }),
       SupportingDocument,
       GetSupportingDocumentDto);
    } catch (error) {
      throw new InternalServerErrorException(error)
    }
  }

  async findManyByUserId(userId: string): Promise<GetSupportingDocumentDto[]> {
    try {
      const query: SelectQueryBuilder<SupportingDocument> =
        this.supportingDocumentRepository
          .createQueryBuilder('document')
          .innerJoinAndSelect('document.eservice', 'eservice')
          .where('eservice.userId = :userId', { userId });
      const documents: SupportingDocument[] = await query.getMany();
      return this.mapper.mapArray(
        documents,
        SupportingDocument,
        GetSupportingDocumentDto,
      );
    } catch (exception: any) {
      throw new InternalServerErrorException(exception);
    }
  }
}
