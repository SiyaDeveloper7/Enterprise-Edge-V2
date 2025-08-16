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
import { EserviceTypeService } from './eservice-type.service';
import { CreateEserviceTypeDto } from './dto/create-eservice-type.dto';
import { UpdateEserviceTypeDto } from './dto/update-eservice-type.dto';
import { GetEserviceTypeDto } from './dto/get-eservice-type.dto';

@ApiBearerAuth()
@ApiTags('EserviceType')
@Controller('eservice-type')
export class EserviceTypeController {

  constructor(private readonly eserviceTypeService: EserviceTypeService) {}

  @Post('create')
  @ApiOkResponse({ type: GetEserviceTypeDto })
  @ApiOperation({ operationId: 'create' })
  create(@Body() createEserviceTypeDto: CreateEserviceTypeDto): Promise<GetEserviceTypeDto> {
    return this.eserviceTypeService.create(createEserviceTypeDto);
  };

  @Put('update')
  @ApiOkResponse({ type: GetEserviceTypeDto })
  @ApiOperation({ operationId: 'update' })
  update(@Body() updateEserviceTypeDto: UpdateEserviceTypeDto): Promise<GetEserviceTypeDto> {
    return this.eserviceTypeService.update(updateEserviceTypeDto);
  };

  @Delete(':id')
  @ApiOkResponse({ type: GetEserviceTypeDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetEserviceTypeDto> {
    return this.eserviceTypeService.remove(id);
  };

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetEserviceTypeDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetEserviceTypeDto> {
    return this.eserviceTypeService.findOne(id);
  };

  @Get('find-many')
  @ApiOkResponse({ type: GetEserviceTypeDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(): Promise<GetEserviceTypeDto[]> {
    return this.eserviceTypeService.findMany();
  };
};