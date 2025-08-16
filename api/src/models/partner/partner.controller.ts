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
import { PartnerService } from './partner.service';
import { CreatePartnerDto } from './dto/create-partner.dto';
import { UpdatePartnerDto } from './dto/update-partner.dto';
import { GetPartnerDto } from './dto/get-partner.dto';

@ApiBearerAuth()
@ApiTags('Partner')
@Controller('partner')
export class PartnerController {

  constructor(private readonly partnerService: PartnerService) { }

  @Post('create')
  @ApiOkResponse({ type: GetPartnerDto })
  @ApiOperation({ operationId: 'create' })
  create(@Body() createPartnerDto: CreatePartnerDto): Promise<GetPartnerDto> {
    return this.partnerService.create(createPartnerDto);
  };

  @Put('update')
  @ApiOkResponse({ type: GetPartnerDto })
  @ApiOperation({ operationId: 'update' })
  update(@Body() updatePartnerDto: UpdatePartnerDto): Promise<GetPartnerDto> {
    return this.partnerService.update(updatePartnerDto);
  };

  @Delete(':id')
  @ApiOkResponse({ type: GetPartnerDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetPartnerDto> {
    return this.partnerService.remove(id);
  };

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetPartnerDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetPartnerDto> {
    return this.partnerService.findOne(id);
  };

  @Get('find-many')
  @ApiOkResponse({ type: GetPartnerDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(): Promise<GetPartnerDto[]> {
    return this.partnerService.findMany();
  };

  @Get('find-by-eservice-type/:eserviceTypeId')
  @ApiOkResponse({ type: GetPartnerDto, isArray: true })
  @ApiOperation({ operationId: 'findPartnersByEserviceType' })
  findPartnersByEserviceType(
    @Param('eserviceTypeId') eserviceTypeId: string
  ): Promise<GetPartnerDto[]> {
    return this.partnerService.findPartnersByEserviceType(eserviceTypeId);
  }
};