import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class GetPurchaseEServiceDto {
  @AutoMap()
  @ApiProperty()
  amount: number;

  @AutoMap()
  @ApiProperty()
  @IsString()
  itemName: string;

    @AutoMap()
  @ApiProperty()
  @IsString()
  reference: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  userId: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  eserviceId: string;

  @AutoMap()
  @ApiProperty()
  @IsString()
  emailAddress: string;

}