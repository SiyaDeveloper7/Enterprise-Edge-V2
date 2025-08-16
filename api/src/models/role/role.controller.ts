import {
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Param,
  Body,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { RoleService } from './role.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { GetRoleDto } from './dto/get-role.dto';
import { Public } from 'src/shared/decorators/auth-exception.decorator';

@ApiBearerAuth()
@ApiTags('Role')
@Controller('role')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Post('create')
  @ApiOkResponse({ type: GetRoleDto })
  @ApiOperation({ operationId: 'create' })
  create(@Body() createRoleDto: CreateRoleDto): Promise<GetRoleDto> {
    return this.roleService.create(createRoleDto);
  }

  @Put('update')
  @ApiOkResponse({ type: GetRoleDto })
  @ApiOperation({ operationId: 'update' })
  update(@Body() updateRoleDto: UpdateRoleDto): Promise<GetRoleDto> {
    return this.roleService.update(updateRoleDto);
  }

  @Delete(':id')
  @ApiOkResponse({ type: GetRoleDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetRoleDto> {
    return this.roleService.remove(id);
  }

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetRoleDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetRoleDto> {
    return this.roleService.findOne(id);
  }

  @Get('find-many')
  @ApiOkResponse({ type: GetRoleDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(): Promise<GetRoleDto[]> {
    return this.roleService.findMany();
  }
}
