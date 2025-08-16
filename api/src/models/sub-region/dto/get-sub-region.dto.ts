import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";
import { GetIncidentDto } from "src/models/incident/dto/get-incident.dto";
import { GetRegionDto } from "src/models/region/dto/get-region.dto";

export class GetSubregionDto {
    @AutoMap()
    @ApiProperty()
    id: string;
  
    @AutoMap()
    @ApiProperty()
    name: string;
  
    @AutoMap()
    @ApiProperty()
    regionId: string;

    @AutoMap()
    @ApiProperty()
    totalIncidents?: number;
  
    @AutoMap()
    @ApiProperty()
    totalImages?: number;
  
    @AutoMap()
    @ApiProperty({ type: () => GetIncidentDto, isArray: true })
    incidents: GetIncidentDto[];
  
    @AutoMap()
    @ApiProperty({ type: () => GetRegionDto })
    region: GetRegionDto;
  }