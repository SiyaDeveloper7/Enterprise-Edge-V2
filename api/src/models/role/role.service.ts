import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { Role } from './entities/role.entity';
import { GetRoleDto } from './dto/get-role.dto';
import { BaseService } from '../../shared/repository/base.service';
import { GeneralRolesEnum } from 'src/shared/enums/general-roles.enum';

@Injectable()
export class RoleService extends BaseService<Role, GetRoleDto> {
  protected entityClass = Role;
  protected dtoClass = GetRoleDto;

  logger: Logger = new Logger(RoleService.name)

  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
    @InjectMapper()
    readonly mapper: Mapper,
  ) {
    super(roleRepository, mapper);
  }

  findOneByName = async (name: GeneralRolesEnum): Promise<GetRoleDto> => {
    try {
      const result: Role = await this.roleRepository.findOneBy({ name });
      return this.mapper.map(
        result,
        Role,
        GetRoleDto,
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  }
}
