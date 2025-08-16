import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsBoolean, IsOptional, IsString } from "class-validator";
import { GetFilterDto } from "src/shared/models/get-filter.dto";
import { toBoolean } from "src/shared/utils/util.helper";

export class GetProvinceFilterDto extends GetFilterDto {

  @Transform(({ value }) => toBoolean(value))
  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  countIncidents: boolean;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  provinceId: string;

  @Transform(({ value }) => toBoolean(value))
  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  countRegions: boolean;

  @Transform(({ value }) => toBoolean(value))
  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  getRegions: boolean;

  @Transform(({ value }) => toBoolean(value))
  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  countRegionSubregions: boolean;

};