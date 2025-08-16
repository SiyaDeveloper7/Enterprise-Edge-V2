import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class GetWardDto {
    @AutoMap()
    @ApiProperty()
    id: string;
  
    @AutoMap()
    @ApiProperty()
    name: string;
  
    @AutoMap()
    @ApiProperty()
    subregionId: string;
  }
  