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
import { PaymentService } from './payment.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { GetPaymentDto } from './dto/get-payment.dto';
import { PayFastPayLoadDto } from './dto/payfast-payload.dto';
import { Public } from 'src/shared/decorators/auth-exception.decorator';

@ApiBearerAuth()
@ApiTags('Payment')
@Controller('payment')
export class PaymentController {

  constructor(private readonly paymentService: PaymentService) {}

  @Public()
  @Post('create')
  @ApiOkResponse({ type: GetPaymentDto })
  @ApiOperation({ operationId: 'create' })
  create(@Body() createPaymentDto: CreatePaymentDto): Promise<GetPaymentDto> {
    return this.paymentService.create(createPaymentDto);
  };

  @Put('update')
  @ApiOkResponse({ type: GetPaymentDto })
  @ApiOperation({ operationId: 'update' })
  update(@Body() updatePaymentDto: UpdatePaymentDto): Promise<GetPaymentDto> {
    return this.paymentService.update(updatePaymentDto);
  };

  @Delete(':id')
  @ApiOkResponse({ type: GetPaymentDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetPaymentDto> {
    return this.paymentService.remove(id);
  };

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetPaymentDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetPaymentDto> {
    return this.paymentService.findOne(id);
  };

  @Get('find-many')
  @ApiOkResponse({ type: GetPaymentDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(): Promise<GetPaymentDto[]> {
    return this.paymentService.findMany();
  };

  @Public()
  @Post('initiate-pay-fast-payment')
  @ApiOkResponse()
  @ApiOperation({ operationId: 'InitiatePayFastPayment' })
  initiatePayFastPayment(@Body() input: PayFastPayLoadDto):Promise<any>{
    return this.paymentService.initiatePayment(input);
  }

  @Public()
  @Post(`transaction-result`)
  @ApiOkResponse()
  @ApiOperation({ operationId: 'transactionResult' })
  transactionResult(@Body() params: any) {
    return this.paymentService.transactionResult(params);
  }

};