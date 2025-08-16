import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class GetBranchDto {
  @AutoMap()
  @ApiProperty()
  @IsString()
  id: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  name: string;
}
