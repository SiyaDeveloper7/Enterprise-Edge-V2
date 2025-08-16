import { CreateEserviceDto } from "./create-eservice.dto";
import { ApiProperty, PartialType } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class UpdateEserviceDto extends PartialType(CreateEserviceDto) {

  @ApiProperty()
  @IsString()
  id: string;

};