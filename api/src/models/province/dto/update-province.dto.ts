import { CreateProvinceDto } from './create-province.dto';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { AutoMap } from '@automapper/classes';

export class UpdateProvinceDto extends PartialType(CreateProvinceDto) {
  @AutoMap()
  @ApiProperty()
  @IsString()
  id: string;
}
