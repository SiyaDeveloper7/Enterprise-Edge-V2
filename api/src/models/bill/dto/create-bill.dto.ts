import { ApiProperty } from "@nestjs/swagger";
import { IsDate, IsEnum, IsNumber, IsString } from "class-validator";
import { BillStatusEnum } from "src/shared/enums/bill-status.enum";
 
export class CreateBillDto {

  @ApiProperty()
  @IsString()
  title: string;

  @ApiProperty()
  @IsNumber()
  amount: number;

  @ApiProperty()
  @IsString()
  billTypeId: string;

  @ApiProperty({ enum:BillStatusEnum, enumName:'BillStatusEnum' })
  @IsEnum(BillStatusEnum)
  status:BillStatusEnum

};