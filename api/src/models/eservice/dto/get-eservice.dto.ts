import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { GetPartnerDto } from 'src/models/partner/dto/get-partner.dto';
import { GetEserviceTypeDto } from 'src/models/eservice-type/dto/get-eservice-type.dto';
import { Benefit } from './create-eservice.dto';
import { IsArray } from 'class-validator';

export class GetEserviceDto {
  @AutoMap()
  @ApiProperty()
  id: string;

  @AutoMap()
  @ApiProperty()
  name: string;

  @AutoMap()
  @ApiProperty()
  description: string;

  @AutoMap()
  @ApiProperty()
  websiteUrl: string;

  @AutoMap()
  @ApiProperty()
  partnerId: string;

  @AutoMap()
  @ApiProperty()
  eserviceTypeId: string;

    @AutoMap()
  @ApiProperty()
  price?: number;

  @AutoMap()
  @ApiProperty({ type: () => Benefit, isArray: true })
  @IsArray()
  benefits?: Benefit[];

  @AutoMap()
  @ApiProperty({ type: () => GetPartnerDto })
  partner: GetPartnerDto;

  @AutoMap()
  @ApiProperty({ type: () => GetEserviceTypeDto })
  eserviceType: GetEserviceTypeDto;
}
