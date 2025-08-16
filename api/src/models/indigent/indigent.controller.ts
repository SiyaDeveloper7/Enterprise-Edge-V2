import { 
  Controller, 
  Delete, 
  Get, 
  Post, 
  Put, 
  Param, 
  Body
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { IndigentService } from './indigent.service';
import { CreateIndigentDto } from './dto/create-indigent.dto';
import { UpdateIndigentDto } from './dto/update-indigent.dto';
import { GetIndigentDto } from './dto/get-indigent.dto';

@ApiBearerAuth()
@ApiTags('Indigent')
@Controller('indigent')
export class IndigentController {

  constructor(private readonly indigentService: IndigentService) {}

  @Post('create')
  @ApiOkResponse({ type: GetIndigentDto })
  @ApiOperation({ operationId: 'create' })
  create(@Body() createIndigentDto: CreateIndigentDto): Promise<GetIndigentDto> {
    return this.indigentService.create(createIndigentDto);
  };

  @Put('update')
  @ApiOkResponse({ type: GetIndigentDto })
  @ApiOperation({ operationId: 'update' })
  update(@Body() updateIndigentDto: UpdateIndigentDto): Promise<GetIndigentDto> {
    return this.indigentService.update(updateIndigentDto);
  };

  @Delete(':id')
  @ApiOkResponse({ type: GetIndigentDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetIndigentDto> {
    return this.indigentService.remove(id);
  };

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetIndigentDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetIndigentDto> {
    return this.indigentService.findOne(id);
  };

  @Get('find-many')
  @ApiOkResponse({ type: GetIndigentDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(): Promise<GetIndigentDto[]> {
    return this.indigentService.findMany();
  };

  @Get('find-many-by-subregion-id/:subregionId')
  @ApiOkResponse({ type: GetIndigentDto, isArray: true })
  @ApiOperation({ operationId: 'findManyBySubregionId' })
  findManyBySubregionId(@Param('subregionId') subregionId: string): Promise<GetIndigentDto[]> {
    return this.indigentService.findManyBySubregionId(subregionId);
  };

};