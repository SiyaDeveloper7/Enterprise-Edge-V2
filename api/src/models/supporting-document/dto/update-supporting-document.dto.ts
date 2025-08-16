import { CreateSupportingDocumentDto } from "./create-supporting-document.dto";
import { ApiProperty, PartialType } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class UpdateSupportingDocumentDto extends PartialType(CreateSupportingDocumentDto) {

  @ApiProperty()
  @IsString()
  id: string;

};