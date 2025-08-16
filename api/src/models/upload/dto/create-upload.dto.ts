import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";
 
export class CreateUploadDto {

  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  url: string;

  @ApiProperty()
  @IsString()
  incidentId?: string;

};