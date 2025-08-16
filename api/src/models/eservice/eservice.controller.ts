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
import { EserviceService } from './eservice.service';
import { CreateEserviceDto } from './dto/create-eservice.dto';
import { UpdateEserviceDto } from './dto/update-eservice.dto';
import { GetEserviceDto } from './dto/get-eservice.dto';
import { Public } from 'src/shared/decorators/auth-exception.decorator';

@ApiBearerAuth()
@ApiTags('Eservice')
@Controller('eservice')
export class EserviceController {
  constructor(private readonly eserviceService: EserviceService) { }

  @Public()
  @Post('create')
  @ApiOkResponse({ type: GetEserviceDto })
  @ApiOperation({ operationId: 'create' })
  create(
    @Body() createEserviceDto: CreateEserviceDto,
  ): Promise<GetEserviceDto> {
    return this.eserviceService.create(createEserviceDto);
  }

  @Put('update')
  @ApiOkResponse({ type: GetEserviceDto })
  @ApiOperation({ operationId: 'update' })
  update(
    @Body() updateEserviceDto: UpdateEserviceDto,
  ): Promise<GetEserviceDto> {
    return this.eserviceService.update(updateEserviceDto);
  }

  @Public()
  @Delete(':id')
  @ApiOkResponse({ type: GetEserviceDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetEserviceDto> {
    return this.eserviceService.remove(id);
  }

  @Public()
  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetEserviceDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetEserviceDto> {
    return this.eserviceService.findOne(id);
  }

  @Public()
  @Get('find-many')
  @ApiOkResponse({ type: GetEserviceDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(): Promise<GetEserviceDto[]> {
    return this.eserviceService.findMany();
  }

  @Public()
  @Get(':name')
  @ApiOkResponse({ type: GetEserviceDto, isArray: false })
  @ApiOperation({ operationId: 'findByName' })
  findByName(@Param('name') name: string): Promise<GetEserviceDto> {
    return this.eserviceService.findByName(name);
  }

  @Get('find-by-partner-and-type/:partnerId/:eserviceTypeId')
  @ApiOkResponse({ type: GetEserviceDto, isArray: true })
  @ApiOperation({
    operationId: 'findEservicesByPartnerAndType'
  })

  findByPartnerAndType(
    @Param('partnerId') partnerId: string,
    @Param('eserviceTypeId') eserviceTypeId: string
  ): Promise<GetEserviceDto[]> {
    return this.eserviceService.findEservicesByPartnerAndType(partnerId, eserviceTypeId);
  }

@Get('purchased-by-user/:userId')
@ApiOkResponse({ type: GetEserviceDto, isArray: true })
@ApiOperation({ operationId: 'findPurchasedByUser' })
findPurchasedByUser(@Param('userId') userId: string): Promise<GetEserviceDto[]> {
  return this.eserviceService.findPurchasedByUser(userId);
}
}
