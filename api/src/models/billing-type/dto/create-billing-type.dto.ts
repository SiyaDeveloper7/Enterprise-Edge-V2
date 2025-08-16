import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";
 
export class CreateBillingTypeDto {

  @ApiProperty()
  @IsString()
  title: string;

  @ApiProperty()
  @IsString()
  userId: string;
};