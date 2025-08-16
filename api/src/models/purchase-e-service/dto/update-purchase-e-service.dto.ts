import { CreatePurchaseEServiceDto } from './create-purchase-e-service.dto';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { AutoMap } from '@automapper/classes';

export class UpdatePurchaseEServiceDto extends PartialType(CreatePurchaseEServiceDto) {
  @ApiProperty()
  @IsString()
  id: string;
  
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