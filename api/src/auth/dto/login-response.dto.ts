import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { GetUserDto } from 'src/models/user/dto/get-user.dto';
export class LoginResponseDto {
  @AutoMap()
  @ApiProperty()
  accessToken: string;

  @AutoMap()
  @ApiProperty({ type: GetUserDto })
  user: GetUserDto;

}
