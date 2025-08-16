import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
 
export class CreatePartnerDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  imageUrl?: string;
}