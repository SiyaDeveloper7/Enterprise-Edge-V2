import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsEnum, IsString } from "class-validator";
import { FileUploadTypeEnum } from "src/shared/enums/file-upload-type.enum";
 
export class IncidentImageUploadDto {

  @ApiProperty()
  @IsString()
  incidentId: string;

  @ApiProperty({ enum: FileUploadTypeEnum, enumName: 'FileUploadTypeEnum' })
  @IsEnum(FileUploadTypeEnum)
  fileType: FileUploadTypeEnum;

  @ApiProperty()
  @IsArray()
  files: FileDto[];

};

export class FileDto {

  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  type: string;

  @ApiProperty()
  @IsString()
  base64: string;

};