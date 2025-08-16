import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  forMember,
  mapFrom,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetIndigentDto } from '../../models/indigent/dto/get-indigent.dto';
import { Indigent } from '../../models/indigent/entities/indigent.entity';
import { CreateIndigentDto } from 'src/models/indigent/dto/create-indigent.dto';

@Injectable()
export class IndigentProfile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        Indigent,
        GetIndigentDto,
        forMember((destination:GetIndigentDto)=>destination.houseHoldOccupants,
        mapFrom((source: Indigent) => source.houseHoldOccupants) ),
        forMember((destination:GetIndigentDto)=>destination.supportingDocuments,
        mapFrom((source: Indigent) => source.supportingDocuments) ),
      );
      createMap(
        mapper,
        CreateIndigentDto,
        Indigent,
        // forMember((destination:Indigent)=>destination.houseHoldOccupants,
        // mapFrom((source: CreateIndigentDto) => source.houseHoldOccupants) ),
        // forMember((destination:Indigent)=>destination.supportingDocuments,
        // mapFrom((source:CreateIndigentDto ) => source.supportingDocuments) ),
      );
    };
    
    
  };

};