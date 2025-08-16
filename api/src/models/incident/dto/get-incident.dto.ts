import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { GetUploadDto } from "src/models/upload/dto/get-upload.dto";
import { IncidentStatusEnum } from "../enums/incident-status.enum";
import { GetUserDto } from "src/models/user/dto/get-user.dto";
import { GetCoordinatesDto } from "src/shared/models/coordinate.dto";
import { GetSubregionDto } from "src/models/sub-region/dto/get-sub-region.dto";

export class GetIncidentDto {

  @AutoMap()
  @ApiProperty()
  id: string;

  @AutoMap()
  @ApiProperty()
  coordinates: GetCoordinatesDto;

  @AutoMap()
  @ApiProperty()
  description: string;

  @AutoMap()
  @ApiProperty({ enum: IncidentStatusEnum, enumName: 'IncidentStatusEnum' })
  status: IncidentStatusEnum;

  @AutoMap()
  @ApiProperty()
  subregionId: string;

  @AutoMap()
  @ApiProperty()
  reference: string;

  @AutoMap()
  @ApiProperty()
  created_at?: Date;

  @AutoMap()
  @ApiProperty()
  totalImages?: number;

  @AutoMap()
  @ApiProperty({ type: GetUploadDto, isArray: true })
  uploads: GetUploadDto[];

  @AutoMap()
  @ApiProperty({ type: () => GetUserDto })
  user: GetUserDto;

  @AutoMap()
  @ApiProperty({ type: () => GetSubregionDto })
  subregion: GetSubregionDto;

};