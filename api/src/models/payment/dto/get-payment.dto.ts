import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsString } from 'class-validator';
import { PaymentStatusEnum } from 'src/shared/enums/payment-status.enum';

export class GetPaymentDto {
  @AutoMap()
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