import { 
  Controller, 
  Delete, 
  Get, 
  Post, 
  Put, 
  Param, 
  Body,
  Query
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { BillingTypeService } from './billing-type.service';
import { CreateBillingTypeDto } from './dto/create-billing-type.dto';
import { UpdateBillingTypeDto } from './dto/update-billing-type.dto';
import { GetBillingTypeDto } from './dto/get-billing-type.dto';
import { BillTypeFilterDto } from './dto/bill-type-filter.dto';

@ApiBearerAuth()
@ApiTags('BillingType')
@Controller('billing-type')
export class BillingTypeController {

  constructor(private readonly billingTypeService: BillingTypeService) {}

  @Post('create')
  @ApiOkResponse({ type: GetBillingTypeDto })
  @ApiOperation({ operationId: 'create' })
  create(@Body() createBillingTypeDto: CreateBillingTypeDto): Promise<GetBillingTypeDto> {
    return this.billingTypeService.create(createBillingTypeDto);
  };

  @Put('update')
  @ApiOkResponse({ type: GetBillingTypeDto })
  @ApiOperation({ operationId: 'update' })
  update(@Body() updateBillingTypeDto: UpdateBillingTypeDto): Promise<GetBillingTypeDto> {
    return this.billingTypeService.update(updateBillingTypeDto);
  };

  @Delete(':id')
  @ApiOkResponse({ type: GetBillingTypeDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetBillingTypeDto> {
    return this.billingTypeService.remove(id);
  };

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetBillingTypeDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetBillingTypeDto> {
    return this.billingTypeService.findOne(id);
  };

  @Get('find-many')
  @ApiOkResponse({ type: GetBillingTypeDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(@Query() input:BillTypeFilterDto): Promise<GetBillingTypeDto[]> {
    return this.billingTypeService.findManyByUser(input);
  };
  
};