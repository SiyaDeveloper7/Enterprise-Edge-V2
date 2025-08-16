import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum } from 'class-validator';
import { AutoMap } from '@automapper/classes';
import { MemberStatus } from 'src/shared/enums/member-status.enum';

export class CreateMemberDto {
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
  @IsString()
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
  @IsString()
  @ApiProperty({ enum: MemberStatus, enumName: "MemberStatus", default: MemberStatus.INVALID })
  @IsEnum(MemberStatus)
  status: string = MemberStatus.INVALID;

  @AutoMap()
  @ApiProperty({ required: false, nullable: true })
  @IsString()
  @IsOptional()
  payed?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  photoBase64: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  proofOfPaymentUrl:string;

  @AutoMap()
  @ApiProperty()
  @IsOptional()
  wardNumber: string;

  @AutoMap()
  @ApiProperty({ required: false })
  @IsOptional()
  membershipNumber: string;
}
