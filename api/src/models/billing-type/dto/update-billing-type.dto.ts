import { CreateBillingTypeDto } from "./create-billing-type.dto";
import { ApiProperty, PartialType } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class UpdateBillingTypeDto extends PartialType(CreateBillingTypeDto) {

  @ApiProperty()
  @IsString()
  id: string;

};