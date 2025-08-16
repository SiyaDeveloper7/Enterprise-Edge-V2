import { BadRequestException, Injectable, InternalServerErrorException, Logger, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { AuthCredentialsDto } from './dto/auth-credentials.dto';
import { LoginResponseDto } from './dto/login-response.dto';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../models/user/user.service';
import { GetRoleDto } from 'src/models/role/dto/get-role.dto';
import { CreateUserDto } from 'src/models/user/dto/create-user.dto';
import { GetUserDto } from 'src/models/user/dto/get-user.dto';
import { User } from 'src/models/user/entities/user.entity';
import { GeneralRolesEnum } from 'src/shared/enums/general-roles.enum';
import { GetJwtPayloadDto } from './dto/get-jwt-payload.dto';
import { JwtPayloadDto } from './dto/jwt-payload.dto';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { RoleService } from 'src/models/role/role.service';

@Injectable()
export class AuthService {

  logger: Logger = new Logger(AuthService.name);

  constructor(
    private jwtService: JwtService,
    private userService: UserService,
    private readonly roleService: RoleService,
    @InjectMapper()
    private readonly mapper: Mapper,
  ) { }

  login = async (login: AuthCredentialsDto): Promise<LoginResponseDto> => {
    try {
      let user: User = await this.userService.findOneByEmail(login.emailAddress);
      if (!user) throw new NotFoundException();
      if (await user.validatePassword(login.password) === false) throw new UnauthorizedException();
      const payload: JwtPayloadDto = {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        emailAddress: user.emailAddress,
      };
      const accessToken: string = this.jwtService.sign(payload);
      delete user['password'];
      return {
        user: this.mapper.map(user, User, GetUserDto),
        accessToken,
      };
    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException();
    }
  };

  registerFromMobile = async (user: CreateUserDto): Promise<LoginResponseDto> => {
    try {
      user.roleId = await this.findOrCreateEndUserRole();
      await this.userService.create(user);
      return await this.login({ emailAddress: user.emailAddress, password: user.password });
    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  refreshToken = async (accessToken: string): Promise<string> => {
    try {
      const decoded: GetJwtPayloadDto = this.jwtService.decode(accessToken);
      if (!decoded.hasOwnProperty('id') && !decoded.hasOwnProperty('iss')) throw new BadRequestException();
      const user = await this.userService.findOne(decoded.id);
      if (!user) throw new BadRequestException();
      const payload: JwtPayloadDto = {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        emailAddress: user.emailAddress,
      };
      const refeshToken: string = this.jwtService.sign(payload);
      return refeshToken;
    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  private findOrCreateEndUserRole = async (): Promise<string> => {
    try {
      let role: GetRoleDto = await this.roleService.findOneByName(GeneralRolesEnum.MEMBER);
      if (!role) role = await this.roleService.create({ name: GeneralRolesEnum.MEMBER });
      return role.id;
    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };
}
