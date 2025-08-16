import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { IsString} from "class-validator";

export class CreateSubregionDto {
    @AutoMap()
    @ApiProperty()
    @IsString()
    name: string;
  
    @AutoMap()
    @ApiProperty()
    @IsString()
    regionId: string;
  }