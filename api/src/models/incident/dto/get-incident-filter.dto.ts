import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsBoolean, IsOptional, IsString } from "class-validator";
import { GetFilterDto } from "src/shared/models/get-filter.dto";
import { toBoolean } from "src/shared/utils/util.helper";

export class GetIncidentFilterDto extends GetFilterDto {

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  searchValue: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  subregionId: string;

  @Transform(({ value }) => toBoolean(value))
  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  countImages: boolean;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  userId: string;

  @Transform(({ value }) => toBoolean(value))
  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  getSubregion: boolean;

};