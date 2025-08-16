import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { BillStatusEnum } from "src/shared/enums/bill-status.enum";

export class GetBillDto {

  @AutoMap()
  @ApiProperty()
  id: string;

  @ApiProperty()
  @AutoMap()
  title: string;

  @ApiProperty()
  @AutoMap()
  amount: number;

  @ApiProperty({required:false})
  @AutoMap()
  date?: Date;

  @ApiProperty()
  @AutoMap()
  billTypeId: string;

  @ApiProperty()
  @AutoMap()
  status:BillStatusEnum

};