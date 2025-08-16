import { CreatePartnerDto } from "./create-partner.dto";
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class UpdatePartnerDto extends PartialType(CreatePartnerDto) {
  @ApiProperty()
  @IsString()
  id: string;
}