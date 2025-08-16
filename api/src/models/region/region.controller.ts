import {
  Controller,
  Post,
  Body,
  Put,
  Delete,
  Param,
  Get,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiTags,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { RegionService } from './region.service';
import { CreateRegionDto } from './dto/create-region.dto';
import { UpdateRegionDto } from './dto/update-region.dto';
import { GetRegionDto } from './dto/get-region.dto';
import { GetRegionFilterDto } from './dto/get-region-filter.dto';
import { Public } from 'src/shared/decorators/auth-exception.decorator';

@ApiBearerAuth()
@ApiTags('Region')
@Controller('region')
export class RegionController {
  constructor(private readonly regionService: RegionService) {}

  @Public()
  @Post('create')
  @ApiOkResponse({ type: GetRegionDto })
  @ApiOperation({ operationId: 'create' })
  create(@Body() dto: CreateRegionDto): Promise<GetRegionDto> {
    return this.regionService.create(dto);
  }

  @Put('update')
  @ApiOkResponse({ type: GetRegionDto })
  @ApiOperation({ operationId: 'update' })
  update(@Body() dto: UpdateRegionDto): Promise<GetRegionDto> {
    return this.regionService.update(dto);
  }

  @Delete(':id')
  @ApiOkResponse({ type: GetRegionDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetRegionDto> {
    return this.regionService.remove(id);
  }

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetRegionDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetRegionDto> {
    return this.regionService.findOne(id);
  }

  @Public()
  @Get('find-many')
  @ApiOkResponse({ type: GetRegionDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(): Promise<GetRegionDto[]> {
    return this.regionService.findMany();
  }

  @Get('by-province/:provinceId')
  @ApiOkResponse({ type: GetRegionDto, isArray: true })
  @ApiOperation({ operationId: 'findByProvince' })
  findByProvince(@Param('provinceId') provinceId: string): Promise<GetRegionDto[]> {
    return this.regionService.findByProvince(provinceId);
  }

  @Get('filter-many')
  @ApiOkResponse({ type: GetRegionDto, isArray: true })
  @ApiOperation({ operationId: 'filterMany' })
  filterMany(@Query() params: GetRegionFilterDto): Promise<GetRegionDto[]> {
    return this.regionService.filterMany(params);
  }
}
