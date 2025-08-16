import { CreateMemberDto } from './create-member.dto';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { AutoMap } from '@automapper/classes';

export class UpdateMemberDto extends PartialType(CreateMemberDto) {
  @ApiProperty()
  @IsString()
  id: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  title: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  gender: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  firstName: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  lastName: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  language: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  race: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  nationality: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  dateOfBirth: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  idNumber: string;

  @AutoMap()
  @ApiProperty()
  disability: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  emailAddress: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  votingStation: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  mobileNumber: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  subregion: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  region: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  residentialAddress: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  postalCode: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  province: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  proofOfPaymentUrl: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  photoUrl: string;
}
