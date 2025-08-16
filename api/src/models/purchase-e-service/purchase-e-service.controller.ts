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
import { PurchaseEServiceService } from './purchase-e-service.service';
import { CreatePurchaseEServiceDto } from './dto/create-purchase-e-service.dto';
import { UpdatePurchaseEServiceDto } from './dto/update-purchase-e-service.dto';
import { GetPurchaseEServiceDto } from './dto/get-purchase-e-service.dto';

@ApiBearerAuth()
@ApiTags('PurchaseEService')
@Controller('purchase-e-service')
export class PurchaseEServiceController {

  constructor(private readonly purchaseEServiceService: PurchaseEServiceService) {}

  @Post('create')
  @ApiOkResponse({ type: GetPurchaseEServiceDto })
  @ApiOperation({ operationId: 'create' })
  create(@Body() createPurchaseEServiceDto: CreatePurchaseEServiceDto): Promise<GetPurchaseEServiceDto> {
    return this.purchaseEServiceService.create(createPurchaseEServiceDto);
  };

  @Put('update')
  @ApiOkResponse({ type: GetPurchaseEServiceDto })
  @ApiOperation({ operationId: 'update' })
  update(@Body() updatePurchaseEServiceDto: UpdatePurchaseEServiceDto): Promise<GetPurchaseEServiceDto> {
    return this.purchaseEServiceService.update(updatePurchaseEServiceDto);
  };

  @Delete(':id')
  @ApiOkResponse({ type: GetPurchaseEServiceDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetPurchaseEServiceDto> {
    return this.purchaseEServiceService.remove(id);
  };

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetPurchaseEServiceDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetPurchaseEServiceDto> {
    return this.purchaseEServiceService.findOne(id);
  };

  @Get('find-many')
  @ApiOkResponse({ type: GetPurchaseEServiceDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(): Promise<GetPurchaseEServiceDto[]> {
    return this.purchaseEServiceService.findMany();
  };
};