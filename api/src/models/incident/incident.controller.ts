import { 
  Controller, 
  Delete, 
  Get, 
  Post, 
  Param, 
  Body,
  Query,
  Put,
  Request
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { IncidentService } from './incident.service';
import { CreateIncidentDto } from './dto/create-incident.dto';
import { GetIncidentDto } from './dto/get-incident.dto';
import { GetIncidentFilterDto } from './dto/get-incident-filter.dto';
import { IncidentStatusEnum } from './enums/incident-status.enum';

@ApiBearerAuth()
@ApiTags('Incident')
@Controller('incident')
export class IncidentController {

  constructor(private readonly incidentService: IncidentService) {}

  @Post('create')
  @ApiOkResponse({ type: GetIncidentDto })
  @ApiOperation({ operationId: 'create' })
  create(@Body() createIncidentDto: CreateIncidentDto): Promise<GetIncidentDto> {
    return this.incidentService.create(createIncidentDto);
  };

  @Put('update-status/:id')
  @ApiOkResponse({ type: GetIncidentDto })
  @ApiOperation({ operationId: 'updateStatus' })
  @ApiQuery({ name: 'status', enum: IncidentStatusEnum })
  updateStatus(@Param('id') id: string, @Query() { status }: { status: IncidentStatusEnum }): Promise<GetIncidentDto> {
    return this.incidentService.updateStatus(id, status);
  };

  @Delete(':id')
  @ApiOkResponse({ type: GetIncidentDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetIncidentDto> {
    return this.incidentService.remove(id);
  };

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetIncidentDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetIncidentDto> {
    return this.incidentService.findOne(id);
  };

  @Get('find-many')
  @ApiOkResponse({ type: GetIncidentDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(@Query() params: GetIncidentFilterDto): Promise<GetIncidentDto[]> {
    return this.incidentService.findMany(params);
  };

};