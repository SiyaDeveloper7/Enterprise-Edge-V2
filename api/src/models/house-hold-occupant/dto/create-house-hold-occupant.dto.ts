import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";
 
export class CreateHouseHoldOccupantDto {

  @ApiProperty()
  @IsString()
  firstName: string;

  @ApiProperty()
  @IsString()
  lastName: string;

  @ApiProperty()
  @IsString()
  age: string;

  @ApiProperty()
  @IsString()
  income: string;

  @ApiProperty()
  @IsString()
  indigentId: string;

};