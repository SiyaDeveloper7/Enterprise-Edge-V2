import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber } from 'class-validator';

export class PagedResultDto<T> {
  @ApiProperty({ type: {}, isArray: true })
  @IsArray()
  readonly items: T[];

  @ApiProperty()
  @IsNumber()
  readonly totalCount: number;

  constructor(items: T[], totalCount = 0) {
    this.items = items;
    this.totalCount = totalCount;
  }
}
