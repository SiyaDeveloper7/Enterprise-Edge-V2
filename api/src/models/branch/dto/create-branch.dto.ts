import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { AutoMap } from '@automapper/classes';

export class CreateBranchDto {
  @AutoMap()
  @ApiProperty()
  @IsString()
  name: string;

}
