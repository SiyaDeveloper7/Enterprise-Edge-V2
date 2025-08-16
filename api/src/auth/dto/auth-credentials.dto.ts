import { ApiProperty } from '@nestjs/swagger';
import { MinLength, IsString, MaxLength, Matches } from 'class-validator';

export class AuthCredentialsDto {
  @ApiProperty()
  @IsString()
  @MinLength(4)
  emailAddress: string;

  @ApiProperty()
  @IsString()
  @MinLength(8)
  @MaxLength(13)
  @Matches(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
    message: 'Password too weak',
  })
  password: string;
}
