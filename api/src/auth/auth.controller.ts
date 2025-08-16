import {
  Body,
  Controller,
  HttpCode,
  Post,
  Query,
  ValidationPipe,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { AuthCredentialsDto } from './dto/auth-credentials.dto';
import { Public } from 'src/shared/decorators/auth-exception.decorator';
import { LoginResponseDto } from './dto/login-response.dto';
import { CreateUserDto } from 'src/models/user/dto/create-user.dto';

@ApiBearerAuth()
@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @ApiOkResponse({ type: LoginResponseDto })
  @ApiOperation({ operationId: 'login' })
  @Post('login')
  login(
    @Body(ValidationPipe) authCredentialsDto: AuthCredentialsDto,
  ): Promise<LoginResponseDto> {
    return this.authService.login(authCredentialsDto);
  }

  @Public()
  @ApiOkResponse({ type: LoginResponseDto })
  @ApiOperation({ operationId: 'registerFromMobile' })
  @Post('register-from-mobile')
  mobileRegister(@Body() user: CreateUserDto): Promise<LoginResponseDto> {
    return this.authService.registerFromMobile(user);
  }

  @Public()
  @ApiOkResponse({ type: 'string' })
  @ApiOperation({ operationId: 'refreshToken' })
  @Post('refresh-token')
  @ApiQuery({ type: 'string', name: 'accessToken', required: true })
  refreshToken(@Query() params: { accessToken: string }): Promise<string> {
    return this.authService.refreshToken(params.accessToken);
  }
}
