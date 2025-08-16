import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, forMember, mapFrom, Mapper, MappingProfile } from '@automapper/core';
import { GetUserDto, GetUserWithEServiceDto } from '../../models/user/dto/get-user.dto';
import { User } from '../../models/user/entities/user.entity';
import { UserEservicesEservice } from 'src/models/eservice/entities/user-eservice.entity';
import { GetEserviceDto } from 'src/models/eservice/dto/get-eservice.dto';

@Injectable()
export class UserProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        User,
        GetUserDto,
        forMember((destination: GetUserDto) => destination.role, mapFrom((source: User) => source.role)),
        forMember((destination: GetUserDto) => destination.incidents, mapFrom((source: User) => source.incidents)),
        forMember((destination: GetUserDto) => destination.subregion, mapFrom((source: User) => source.subregion)),
      );

      createMap(
        mapper,
        User,
        GetUserWithEServiceDto,
        forMember(
          (dest: GetUserWithEServiceDto) => dest.eservices,
          mapFrom((source: User) =>
            source.eservices.map((service: UserEservicesEservice) => {
              return {
                id: service.id,
                name: service.eservice.name,
                description: service.eservice.description,
                // categories: service.eservice.categories,
              } as GetEserviceDto;
            }),
          ),
        ),
      );
    };
  }
}
