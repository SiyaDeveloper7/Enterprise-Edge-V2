import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString, IsNumber } from "class-validator";

export class UpdateWardDto {

  @ApiProperty()
  @IsString()
  id: string;
    @AutoMap()
    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    name?: string;
  
    @AutoMap()
    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    subregionId?: string;
  }