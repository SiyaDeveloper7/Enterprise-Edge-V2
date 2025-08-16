import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class GetVotingDistrictDto {
    @AutoMap()
    @ApiProperty()
    id: string;
  
    @AutoMap()
    @ApiProperty()
    name: string;
  
    @AutoMap()
    @ApiProperty()
    code: string;
  
    @AutoMap()
    @ApiProperty()
    wardId: string;
  }
  