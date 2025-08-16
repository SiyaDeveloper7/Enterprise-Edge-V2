import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { AutoMap } from '@automapper/classes';

export class CreateUserDto {
  @ApiProperty()
  @AutoMap()
  @IsString()
  firstName: string;

  @ApiProperty()
  @IsString()
  @AutoMap()
  lastName: string;

  @ApiProperty()
  @IsString()
  phoneNumber: string;

  @ApiProperty()
  @IsString()
  @AutoMap()
  emailAddress: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  roleId?: string;

  @ApiProperty()
  @IsString()
  subregionId: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  password?: string;
}
