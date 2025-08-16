import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";

export class GetUploadDto {

  @AutoMap()
  @ApiProperty()
  id: string;

  @AutoMap()
  @ApiProperty()
  name: string;

  @AutoMap()
  @ApiProperty()
  url: string;

};