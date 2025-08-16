import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetUploadDto } from '../../models/upload/dto/get-upload.dto';
import { Upload } from '../../models/upload/entities/upload.entity';

@Injectable()
export class UploadProfile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        Upload,
        GetUploadDto,
      );
    };
  };

};