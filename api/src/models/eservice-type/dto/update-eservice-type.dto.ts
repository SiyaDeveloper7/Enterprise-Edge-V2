import { CreateEserviceTypeDto } from './create-eservice-type.dto';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class UpdateEserviceTypeDto extends PartialType(CreateEserviceTypeDto) {
  @ApiProperty()
  @IsString()
  id: string;

}