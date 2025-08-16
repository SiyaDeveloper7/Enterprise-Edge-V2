import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsString } from 'class-validator';
import { AutoMap } from '@automapper/classes';
import { PaymentStatusEnum } from 'src/shared/enums/payment-status.enum';
 
export class CreatePaymentDto {
  @AutoMap()
  @ApiProperty()
  @IsNumber()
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
 status: PaymentStatusEnum;

  @AutoMap()
  @ApiProperty()
 @IsString()
 emailAddress: string;

}