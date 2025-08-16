import { CreateBillDto } from "./create-bill.dto";
import { ApiProperty, PartialType } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class UpdateBillDto extends PartialType(CreateBillDto) {

  @ApiProperty()
  @IsString()
  id: string;

};