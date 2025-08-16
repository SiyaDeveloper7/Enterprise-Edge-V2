import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetSupportingDocumentDto } from '../../models/supporting-document/dto/get-supporting-document.dto';
import { SupportingDocument } from '../../models/supporting-document/entities/supporting-document.entity';

@Injectable()
export class SupportingDocumentProfile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        SupportingDocument,
        GetSupportingDocumentDto,
      );
    };
  };

};