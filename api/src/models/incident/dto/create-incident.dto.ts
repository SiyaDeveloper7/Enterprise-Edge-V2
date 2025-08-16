import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsObject, IsOptional, IsString } from "class-validator";
import { IncidentStatusEnum } from "../enums/incident-status.enum";
import { CreateCoordinatesDto } from "src/shared/models/coordinate.dto";
 
export class CreateIncidentDto {

  @ApiProperty()
  @IsString()
  userId: string;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty({ enum: IncidentStatusEnum, enumName: 'IncidentStatusEnum', required: false })
  @IsEnum(IncidentStatusEnum)
  @IsOptional()
  status?:  IncidentStatusEnum = IncidentStatusEnum.NEW;

  @ApiProperty()
  @IsString()
  subregionId: string;

  @ApiProperty()
  @IsObject()
  coordinates: CreateCoordinatesDto;

};