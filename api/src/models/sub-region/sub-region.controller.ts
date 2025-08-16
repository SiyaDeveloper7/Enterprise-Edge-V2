import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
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
import { CreateSubregionDto } from './dto/create-sub-region.dto';
import { GetSubregionDto } from './dto/get-sub-region.dto';
import { UpdateSubregionDto } from './dto/update-sub-region.dto';
import { SubregionService } from './sub-region.service';
import { GetSubregionFilterDto } from './dto/get-sub-region-filter.dto';
import { GetUserDto } from '../user/dto/get-user.dto';
import { Public } from 'src/shared/decorators/auth-exception.decorator';

@ApiBearerAuth()
@ApiTags('Subregion')
@Controller('subregion')
export class SubregionController {
  constructor(private readonly subregionService: SubregionService) {}

  @Public()
  @Post('create')
  @ApiOkResponse({ type: GetSubregionDto })
  @ApiOperation({ operationId: 'createSubregion' })
  create(@Body() dto: CreateSubregionDto): Promise<GetSubregionDto> {
    return this.subregionService.create(dto);
  }

  @Put('update')
  @ApiOkResponse({ type: GetSubregionDto })
  @ApiOperation({ operationId: 'updateSubregion' })
  update(@Body() dto: UpdateSubregionDto): Promise<GetSubregionDto> {
    return this.subregionService.update(dto);
  }

  @Delete(':id')
  @ApiOkResponse({ type: GetSubregionDto })
  @ApiOperation({ operationId: 'deleteSubregion' })
  remove(@Param('id') id: string): Promise<GetSubregionDto> {
    return this.subregionService.remove(id);
  }

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetSubregionDto })
  @ApiOperation({ operationId: 'findOneSubregion' })
  findOne(@Param('id') id: string): Promise<GetSubregionDto> {
    return this.subregionService.findOne(id);
  }

  @Public()
  @Get('find-many')
  @ApiOkResponse({ type: GetSubregionDto, isArray: true })
  @ApiOperation({ operationId: 'findManySubregion' })
  findMany(): Promise<GetSubregionDto[]> {
    return this.subregionService.findMany();
  }

  @Get('by-region/:regionId')
  @ApiOkResponse({ type: GetSubregionDto, isArray: true })
  @ApiOperation({ operationId: 'findByRegion' })
  findByRegion(@Param('regionId') regionId: string): Promise<GetSubregionDto[]> {
    return this.subregionService.findByRegion(regionId);
  }

  @Get('get-by-province/:provinceId')
  @ApiOkResponse({ type: GetSubregionDto, isArray: true })
  @ApiOperation({ operationId: 'getByProvince' })
  getByProvince(@Param('provinceId') provinceId: string): Promise<GetSubregionDto[]> {
    return this.subregionService.getByProvince(provinceId);
  }

  @Public()
  @Get('filter-many')
  @ApiOkResponse({ type: GetSubregionDto, isArray: true })
  @ApiOperation({ operationId: 'filterMany' })
  filterMany(@Query() params: GetSubregionFilterDto): Promise<GetSubregionDto[]> {
    return this.subregionService.filterMany(params);
  }

  @Get('get/eservice/applications')
  @ApiOkResponse({ type: GetUserDto, isArray: true })
  @ApiOperation({ operationId: 'getEServiceApplications' })
  getMunicipalityUsers(@Param('subregionId') subregionId: string): Promise<GetUserDto[]> {
    return this.subregionService.getEServiceApplications(subregionId);
  }
}
