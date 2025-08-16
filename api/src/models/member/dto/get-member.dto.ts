import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';

export class GetMemberDto {
  @AutoMap()
  @ApiProperty()
  id: string;

  @AutoMap()
  @ApiProperty()
  title: string;

  @AutoMap()
  @ApiProperty()
  gender: string;

  @AutoMap()
  @ApiProperty()
  firstName: string;

  @AutoMap()
  @ApiProperty()
  lastName: string;

  @AutoMap()
  @ApiProperty()
  language: string;

  @AutoMap()
  @ApiProperty()
  race: string;

  @AutoMap()
  @ApiProperty()
  nationality: string;

  @AutoMap()
  @ApiProperty()
  dateOfBirth: string;

  @AutoMap()
  @ApiProperty()
  idNumber: string;

  @AutoMap()
  @ApiProperty()
  disability: boolean;

  @AutoMap()
  @ApiProperty()
  emailAddress: string;

  @AutoMap()
  @ApiProperty()
  votingStation: string;

  @AutoMap()
  @ApiProperty()
  mobileNumber: string;

  @AutoMap()
  @ApiProperty()
  subregion: string;

  @AutoMap()
  @ApiProperty()
  region: string;

  @AutoMap()
  @ApiProperty()
  residentialAddress: string;

  @AutoMap()
  @ApiProperty()
  postalCode: string;

  @AutoMap()
  @ApiProperty()
  province: string;

  @AutoMap()
  @ApiProperty()
  proofOfPaymentUrl: string;

  @AutoMap()
  @ApiProperty()
  photoUrl: string;

  @AutoMap()
  @ApiProperty()
  status: string;

  @AutoMap()
  @ApiProperty()
  payed: boolean;

  @AutoMap()
  @ApiProperty()
  created_at: Date;

  @AutoMap()
  @ApiProperty()
  wardNumber: string;
}
