import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { Payment } from './entities/payment.entity';
import { GetPaymentDto } from './dto/get-payment.dto';
import { BaseService } from '../../shared/repository/base.service';
import { PayFastPayLoadDto } from './dto/payfast-payload.dto';
import axios from 'axios';
import { PayFastStatusEnum } from 'src/shared/enums/payfast-status.enum';
import { PaymentStatusEnum } from 'src/shared/enums/payment-status.enum';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { MemberService } from '../member/member.service';
import { GetMemberDto } from '../member/dto/get-member.dto';

@Injectable()
export class PaymentService extends BaseService<Payment, GetPaymentDto> {
  protected entityClass = Payment;
  protected dtoClass = GetPaymentDto;

  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepository: Repository<Payment>,
    @InjectMapper()
    readonly mapper: Mapper,
    private readonly memberService: MemberService
  ) {
    super(paymentRepository, mapper);
  }

  async initiatePayment(input: PayFastPayLoadDto): Promise<any> {
    const params = new URLSearchParams();
    params.append('m_payment_id', input.m_payment_id);
    params.append('merchant_id', process.env.MERCHANT_ID);
    params.append('merchant_key', process.env.MERCHANT_KEY);
    params.append('amount', input.amount.toString());
    params.append('item_name', input.item_name);
    params.append('name_last', input.name_last);
    params.append('email_address', input.email_address);
    params.append('notify_url', process.env.NOTIFY_URL);
    params.append('return_url', process.env.FRONT_END_URL+"/complete-pages");
    params.append('cancel_url', process.env.FRONT_END_URL+"/cancel-page" );

    try {
      const response = await axios.post(
        process.env.PAY_FAST_URL,params, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        }
      });
      return { url: response.request.res.responseUrl };
    } catch (error) {
      console.log(error)
      throw new InternalServerErrorException();
    };
  };

  async transactionResult(input: any): Promise<void> {
    try {
      const payment:GetPaymentDto = await this.findOne(input?.m_payment_id);
      if (!payment) return;
      let member:GetMemberDto;
      switch (input?.payment_status) {
        case PayFastStatusEnum.COMPLETED:
            payment.status = PaymentStatusEnum.SUCCESSFUL;
            member = await this.memberService.findOne(payment.memberId);
          break;
        case PayFastStatusEnum.CANCELLED:
          payment.status = PaymentStatusEnum.CANCELLED;
          break;
        default:
          break;
      }
      if(member){
        member.payed = true;
        await this.memberService.update(member);
      }
      await this.update(payment as UpdatePaymentDto);

    } catch (error) {
      throw new InternalServerErrorException();
    };
  };
}