import { CreateHouseHoldOccupantDto } from "./create-house-hold-occupant.dto";
import { ApiProperty, PartialType } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class UpdateHouseHoldOccupantDto extends PartialType(CreateHouseHoldOccupantDto) {

  @ApiProperty()
  @IsString()
  id: string;

};