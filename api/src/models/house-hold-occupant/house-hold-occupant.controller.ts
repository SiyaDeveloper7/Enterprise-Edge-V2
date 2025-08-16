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
import { HouseHoldOccupantService } from './house-hold-occupant.service';
import { CreateHouseHoldOccupantDto } from './dto/create-house-hold-occupant.dto';
import { UpdateHouseHoldOccupantDto } from './dto/update-house-hold-occupant.dto';
import { GetHouseHoldOccupantDto } from './dto/get-house-hold-occupant.dto';

@ApiBearerAuth()
@ApiTags('HouseHoldOccupant')
@Controller('house-hold-occupant')
export class HouseHoldOccupantController {

  constructor(private readonly houseHoldOccupantService: HouseHoldOccupantService) {}

  @Post('create')
  @ApiOkResponse({ type: GetHouseHoldOccupantDto })
  @ApiOperation({ operationId: 'create' })
  create(@Body() createHouseHoldOccupantDto: CreateHouseHoldOccupantDto): Promise<GetHouseHoldOccupantDto> {
    return this.houseHoldOccupantService.create(createHouseHoldOccupantDto);
  };

  @Put('update')
  @ApiOkResponse({ type: GetHouseHoldOccupantDto })
  @ApiOperation({ operationId: 'update' })
  update(@Body() updateHouseHoldOccupantDto: UpdateHouseHoldOccupantDto): Promise<GetHouseHoldOccupantDto> {
    return this.houseHoldOccupantService.update(updateHouseHoldOccupantDto);
  };

  @Delete(':id')
  @ApiOkResponse({ type: GetHouseHoldOccupantDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetHouseHoldOccupantDto> {
    return this.houseHoldOccupantService.remove(id);
  };

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetHouseHoldOccupantDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetHouseHoldOccupantDto> {
    return this.houseHoldOccupantService.findOne(id);
  };

  @Get('find-many')
  @ApiOkResponse({ type: GetHouseHoldOccupantDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(): Promise<GetHouseHoldOccupantDto[]> {
    return this.houseHoldOccupantService.findMany();
  };

  @Get('find-many-by-indigent-id/:indigentId')
  @ApiOkResponse({ type: GetHouseHoldOccupantDto, isArray: true })
  @ApiOperation({ operationId: 'findManyByIndigentId' })
  findManyByIndigentId(@Param('indigentId') indigentId: string): Promise<GetHouseHoldOccupantDto[]> {
    return this.houseHoldOccupantService.findManyByIndigentId(indigentId);
  };

};