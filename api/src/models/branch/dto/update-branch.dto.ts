import { CreateBranchDto } from './create-branch.dto';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { AutoMap } from '@automapper/classes';

export class UpdateBranchDto extends PartialType(CreateBranchDto) {
  @ApiProperty()
  @IsString()
  id: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  name: string;
}
