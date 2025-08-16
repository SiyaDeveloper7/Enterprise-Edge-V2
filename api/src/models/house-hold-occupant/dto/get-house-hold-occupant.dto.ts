import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";

export class GetHouseHoldOccupantDto {

  @AutoMap()
  @ApiProperty()
  id: string;

  @AutoMap()
  @ApiProperty()
  firstName: string;

  @AutoMap()
  @ApiProperty()
  lastName: string;

  @AutoMap()
  @ApiProperty()
  age: string;

  @AutoMap()
  @ApiProperty()
  income: string;

  @AutoMap()
  @ApiProperty()
  indigentId: string;

};