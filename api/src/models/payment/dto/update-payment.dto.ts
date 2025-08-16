import { CreatePaymentDto } from './create-payment.dto';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsEnum, IsString } from 'class-validator';
import { AutoMap } from '@automapper/classes';
import { PaymentStatusEnum } from 'src/shared/enums/payment-status.enum';

export class UpdatePaymentDto extends PartialType(CreatePaymentDto) {
  @ApiProperty()
  @IsString()
  id: string;
  
  @AutoMap()
  @ApiProperty()
  amount: number;

  @AutoMap()
  @ApiProperty()
 @IsString()
 item: string;

  @AutoMap()
  @ApiProperty()
 @IsString()
 memberId: string;

  @AutoMap()
  @ApiProperty({ enum: PaymentStatusEnum, enumName: "PaymentStatusEnum", default: PaymentStatusEnum.INVALID })
  @IsEnum(PaymentStatusEnum)
  status: PaymentStatusEnum;;

  @AutoMap()
  @ApiProperty()
 @IsString()
 emailAddress: string;

}