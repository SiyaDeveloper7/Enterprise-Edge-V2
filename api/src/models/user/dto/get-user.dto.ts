import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { GetEserviceDto } from 'src/models/eservice/dto/get-eservice.dto';
import { GetIncidentDto } from 'src/models/incident/dto/get-incident.dto';
import { GetRoleDto } from 'src/models/role/dto/get-role.dto';
import { GetSubregionDto } from 'src/models/sub-region/dto/get-sub-region.dto';

export class GetUserDto {
  @AutoMap()
  @ApiProperty()
  id: string;

  @ApiProperty()
  @AutoMap()
  firstName: string;

  @ApiProperty()
  @AutoMap()
  lastName: string;

  @AutoMap()
  @ApiProperty()
  phoneNumber: string;

  @ApiProperty()
  @AutoMap()
  emailAddress: string;

  @ApiProperty()
  @AutoMap()
  roleId: string;

  @AutoMap()
  @ApiProperty()
  subregionId: string;

  @AutoMap()
  @ApiProperty()
  role: GetRoleDto;

  @AutoMap()
  @ApiProperty({ type: () => GetIncidentDto })
  incidents: GetIncidentDto[];

  @AutoMap()
  @ApiProperty({ type: () => GetSubregionDto })
  subregion: GetSubregionDto;
}

export class GetUserWithEServiceDto extends GetUserDto {
  @AutoMap()
  @ApiProperty()
  eservices?: GetEserviceDto[];
}
