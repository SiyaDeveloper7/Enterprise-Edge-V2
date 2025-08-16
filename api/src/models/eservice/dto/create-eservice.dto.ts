import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsOptional, IsString } from 'class-validator';

// class SubCategory {
//   @ApiProperty()
//   @IsString()
//   name: string;

//   @ApiProperty()
//   @IsString()
//   url: string;

//   @ApiProperty({ required: false, nullable: true })
//   @IsOptional()
//   canApply?: boolean;

//   @ApiProperty({ required: false, nullable: true })
//   @IsOptional()
//   price?: number;
// }

// export class Category {
//   @ApiProperty()
//   @IsString()
//   name: string;

//   @ApiProperty({ type: () => SubCategory, isArray: true })
//   @IsArray()
//   subs: SubCategory[];
// }

export class Benefit {
  @ApiProperty()
  @IsString()
  name: string;
}

export class CreateEserviceDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty({ required: false, nullable: true })
  @IsString()
  @IsOptional()
  description: string;

  @ApiProperty({ required: false, nullable: true })
  @IsString()
  @IsOptional()
  websiteUrl: string;

  @ApiProperty({ type: () => Benefit, isArray: true, required: false, nullable: true })
  @IsArray()
  @IsOptional()
  benefits?: Benefit[];

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  price?: number;

  // @ApiProperty({ type: () => Category, isArray: true, required: false, nullable: true })
  // @IsArray()
  // @IsOptional()
  // categories?: Category[];

  @ApiProperty({ required: false, nullable: true })
  @IsString()
  @IsOptional()
  partnerId?: string;

  @ApiProperty({ required: false, nullable: true })
  @IsString()
  @IsOptional()
  eserviceTypeId?: string;
}
