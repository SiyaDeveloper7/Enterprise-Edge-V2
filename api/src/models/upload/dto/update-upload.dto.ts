import { CreateUploadDto } from "./create-upload.dto";
import { ApiProperty, PartialType } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class UpdateUploadDto extends PartialType(CreateUploadDto) {

  @ApiProperty()
  @IsString()
  id: string;

};