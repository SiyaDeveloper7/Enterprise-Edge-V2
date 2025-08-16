import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNumber } from "class-validator";

export class CreateRegionDto {
    @AutoMap()
    @ApiProperty()
    @IsString()
    name: string;
  
    @AutoMap()
    @ApiProperty()
    @IsString()
    provinceId: string;
  }