import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { AutoMap } from '@automapper/classes';
import { ProvinceEnum } from 'src/shared/enums/province.enum';

export class CreateProvinceDto {
  @ApiProperty()
  @IsEnum(ProvinceEnum)
  name: ProvinceEnum;
}
