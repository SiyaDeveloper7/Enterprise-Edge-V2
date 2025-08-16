import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { ProvinceService } from './province.service';
import { GetProvinceDto } from './dto/get-province.dto';
import { GetProvinceFilterDto } from './dto/get-province-filter.dto';
import { Public } from 'src/shared/decorators/auth-exception.decorator';
import { CreateProvinceDto } from './dto/create-province.dto';
import { UpdateProvinceDto } from './dto/update-province.dto';

@ApiBearerAuth()
@ApiTags('Province')
@Controller('province')
export class ProvinceController {
  constructor(private readonly provinceService: ProvinceService) {}

  @Post('create')
  @ApiOkResponse({ type: GetProvinceDto })
  @ApiOperation({ operationId: 'create' })
  create(
    @Body() createProvinceDto: CreateProvinceDto,
  ): Promise<GetProvinceDto> {
    return this.provinceService.create(createProvinceDto);
  }

  @Put('update')
  @ApiOkResponse({ type: GetProvinceDto })
  @ApiOperation({ operationId: 'update' })
  update(
    @Body() updateProvinceDto: UpdateProvinceDto,
  ): Promise<GetProvinceDto> {
    return this.provinceService.update(updateProvinceDto);
  }

  @Delete(':id')
  @ApiOkResponse({ type: GetProvinceDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetProvinceDto> {
    return this.provinceService.remove(id);
  }

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetProvinceDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetProvinceDto> {
    return this.provinceService.findOne(id);
  }

  @Public()
  @Get('find-many')
  @ApiOkResponse({ type: GetProvinceDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(): Promise<GetProvinceDto[]> {
    return this.provinceService.findMany();
  }

  @Get('filter-many')
  @ApiOkResponse({ type: GetProvinceDto, isArray: true })
  @ApiOperation({ operationId: 'filterMany' })
  filterMany(@Query() params: GetProvinceFilterDto): Promise<GetProvinceDto[]> {
    return this.provinceService.filterMany(params);
  };
}
