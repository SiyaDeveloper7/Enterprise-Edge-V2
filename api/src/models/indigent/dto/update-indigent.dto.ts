import { CreateIndigentDto } from "./create-indigent.dto";
import { ApiProperty, PartialType } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class UpdateIndigentDto extends PartialType(CreateIndigentDto) {

  @ApiProperty()
  @IsString()
  id: string;

};