import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';
import { AutoMap } from '@automapper/classes';
 
export class CreatePurchaseEServiceDto {
  @AutoMap()
  @ApiProperty()
  @IsNumber()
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