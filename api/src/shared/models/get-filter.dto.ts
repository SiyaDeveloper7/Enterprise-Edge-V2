import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsOptional, IsString } from 'class-validator';
import { toBoolean } from '../utils/util.helper';

export class GetFilterDto {
  @ApiProperty({ required: false })
  @IsOptional()
  status?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  skipCount?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  maxResultCount?: number;

  @Transform(({ value }) => toBoolean(value))
  @ApiProperty({ required: false })
  @IsOptional()
  isActive?: boolean = true;
  
}
