import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNumber } from "class-validator";

export class CreateVotingDistrictDto{
    @AutoMap()
    @ApiProperty()
    @IsString()
    name: string;
  
    @AutoMap()
    @ApiProperty()
    @IsString()
    code: string;
  
    @AutoMap()
    @ApiProperty()
    @IsString()
    wardId: string;
  }