import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsOptional, IsString } from 'class-validator';
import { CreateSupportingDocumentDto } from '../../supporting-document/dto/create-supporting-document.dto';

export class CreateEServiceApplicationDto {
  @ApiProperty()
  @IsString()
  userId: string;

  @ApiProperty()
  @IsString()
  eserviceId: string;

  @ApiProperty({ required: false, type: CreateSupportingDocumentDto, isArray: true })
  @IsOptional()
  @IsArray()
  supportingDocuments: CreateSupportingDocumentDto[];
}
