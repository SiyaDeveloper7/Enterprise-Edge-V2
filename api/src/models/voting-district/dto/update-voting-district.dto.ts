import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString, IsNumber } from "class-validator";

export class UpdateVotingDistrictDto {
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
    code?: string;
  
    @AutoMap()
    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    wardId?: string;
  }