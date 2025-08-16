import {
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Param,
  Body,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { GetUserDto, GetUserWithEServiceDto } from './dto/get-user.dto';
import { PaginationQueryDto } from '../../shared/models/pagination-query.dto';
import { PagedResultDto } from '../../shared/models/paged-result.dto';
import { ApiPaginatedResponse } from '../../shared/decorators/api-paginated-response.decorator';
import { Public } from 'src/shared/decorators/auth-exception.decorator';
import { CreateEServiceApplicationDto } from './dto/create-e-service-application.dto';
import { GetUserFilterDto } from './dto/get-user-filter.dto';

@ApiBearerAuth()
@ApiTags('User')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Public()
  @Post('create')
  @ApiOkResponse({ type: GetUserDto })
  @ApiOperation({ operationId: 'create' })
  create(@Body() createUserDto: CreateUserDto): Promise<GetUserDto> {
    return this.userService.create(createUserDto);
  }

  @Delete(':id')
  @ApiOkResponse({ type: GetUserDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetUserDto> {
    return this.userService.remove(id);
  }

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetUserDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetUserDto> {
    return this.userService.findOne(id);
  }

  @Get('find-many-paginated')
  @ApiPaginatedResponse(GetUserDto)
  @ApiOperation({ operationId: 'findManyPaginated' })
  findManyPaginated(
    @Query() paginationQuery: PaginationQueryDto,
  ): Promise<PagedResultDto<GetUserDto>> {
    const { page, limit } = paginationQuery;
    return this.userService.findManyPaginated(page, limit);
  }
  // @Get('find-all')
  // @ApiOkResponse({ type: [GetUserDto] })
  // @ApiOperation({ operationId: 'findAll' })
  // findAll(): Promise<GetUserDto[]> {
  //   return this.userService.findMany();
  // }

  @Put('update')
  @ApiOkResponse({ type: GetUserDto })
  @ApiOperation({ operationId: 'update' })
  update(@Body() updateUserDto: UpdateUserDto): Promise<GetUserDto> {
    return this.userService.update(updateUserDto);
  }

  @Public()
  @Get('find-many')
  @ApiOkResponse({ type: GetUserDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(@Query() params: GetUserFilterDto): Promise<GetUserDto[]> {
    return this.userService.findMany(params);
  };

  @Public()
  @Post('/apply/e-service')
  @ApiOkResponse({ type: GetUserDto })
  @ApiOperation({ operationId: 'eServiceApplication' })
  eServiceApplication(
    @Body() eServiceApplicationDto: CreateEServiceApplicationDto,
  ): Promise<GetUserWithEServiceDto> {
    return this.userService.eServiceApplication(eServiceApplicationDto);
  }

  @Public()
  @Get('/get/subregion/applications/:subregionId')
  @ApiOkResponse({ type: GetUserWithEServiceDto, isArray: true })
  @ApiOperation({ operationId: 'getApplicationsBySubregion' })
  getEServiceApplicationsBySubregion(
    @Param('subregionId') subregionId: string
  ): Promise<GetUserWithEServiceDto[]> {
    return this.userService.getMaspalaUsersWithEServices(subregionId);
  }

}
