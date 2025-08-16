import { Module } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentController } from './payment.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from './entities/payment.entity';
import { PaymentProfile } from '../../shared/profiles/payment.profile';
import { MemberService } from '../member/member.service';
import { Member } from '../member/entities/member.entity';
import { MemberModule } from '../member/member.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Payment,Member]),
    MemberModule
  ],
  controllers: [PaymentController],
  providers: [PaymentService, PaymentProfile],
})
export class PaymentModule {}