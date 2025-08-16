import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  forMember,
  mapFrom,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { GetIncidentDto } from '../../models/incident/dto/get-incident.dto';
import { Incident } from '../../models/incident/entities/incident.entity';

@Injectable()
export class IncidentProfile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        Incident,
        GetIncidentDto,
        forMember((destination: GetIncidentDto) => destination.created_at, mapFrom((source: Incident) => source.created_at)),
        forMember((destination: GetIncidentDto) => destination.user, mapFrom((source: Incident) => source.user)),
        forMember((destination: GetIncidentDto) => destination.uploads, mapFrom((source: Incident) => source.uploads)),
        forMember((destination: GetIncidentDto) => destination.subregion, mapFrom((source: Incident) => source.subregion)),
        forMember((destination: GetIncidentDto) => destination.coordinates, mapFrom((source: Incident) => source.coordinates)),
        forMember((destination: GetIncidentDto) => destination.totalImages, mapFrom((source: any) => source.totalImages))
      );
    };
  };

};