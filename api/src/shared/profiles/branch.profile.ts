import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetBranchDto } from '../../models/branch/dto/get-branch.dto';
import { Branch } from '../../models/branch/entities/branch.entity';

@Injectable()
export class BranchProfile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        Branch,
        GetBranchDto,
      );
    };
  }
}