import { IsString, IsArray, ValidateNested } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class EntityField {
  @IsString()
  @ApiProperty()
  name: string;

  @IsString()
  @ApiProperty()
  type: string;
}

export class CreateEntityDto {
  @ApiProperty({ type: () => EntityField, isArray: true })
  @IsArray()
  fields: EntityField[];

  @IsString()
  @ApiProperty()
  entityName: string;
}
