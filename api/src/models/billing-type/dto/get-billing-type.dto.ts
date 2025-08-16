import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { GetBillDto } from "src/models/bill/dto/get-bill.dto";

export class GetBillingTypeDto {

  @AutoMap()
  @ApiProperty()
  id: string;

  @AutoMap()
  @ApiProperty()
  title: string;

  @AutoMap()
  @ApiProperty()
  userId: string;

  @AutoMap()
  @ApiProperty({type:GetBillDto})
  bills: GetBillDto[];

};