import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";
import { SupportingDocumentEnum } from "src/shared/enums/supporting-document.enum";

export class CreateSupportingDocumentDto {
  @ApiProperty()
  @IsString()
  name: string|SupportingDocumentEnum;

  @ApiProperty()
  @IsString()
  type: string;

  @ApiProperty()
  document: string;

  @ApiProperty({required:false})
  @IsString()
  @IsOptional()
  url: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  indigentId: string;

};
