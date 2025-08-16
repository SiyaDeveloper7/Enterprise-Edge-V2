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
import { BillService } from './bill.service';
import { CreateBillDto } from './dto/create-bill.dto';
import { UpdateBillDto } from './dto/update-bill.dto';
import { GetBillDto } from './dto/get-bill.dto';
import { Public } from 'src/shared/decorators/auth-exception.decorator';

@ApiBearerAuth()
@ApiTags('Bill')
@Controller('bill')
export class BillController {

  constructor(private readonly billService: BillService) {}

  @Post('create')
  @ApiOkResponse({ type: GetBillDto })
  @ApiOperation({ operationId: 'create' })
  create(@Body() createBillDto: CreateBillDto): Promise<GetBillDto> {
    return this.billService.create(createBillDto);
  };

  @Put('update')
  @ApiOkResponse({ type: GetBillDto })
  @ApiOperation({ operationId: 'update' })
  update(@Body() updateBillDto: UpdateBillDto): Promise<GetBillDto> {
    return this.billService.update(updateBillDto);
  };

  @Delete(':id')
  @ApiOkResponse({ type: GetBillDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetBillDto> {
    return this.billService.remove(id);
  };

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetBillDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetBillDto> {
    return this.billService.findOne(id);
  };

  @Get('find-many')
  @ApiOkResponse({ type: GetBillDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(): Promise<GetBillDto[]> {
    return this.billService.findMany();
  };

  @Public()
  @Post('transaction-result')
  @ApiOkResponse()
  @ApiOperation({ operationId: 'transactionResult' })
  transactionResult(@Body() params: any){
    return this.billService.transactionResult(params);
  }

};