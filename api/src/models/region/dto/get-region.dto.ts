import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";
import { GetProvinceDto } from "src/models/province/dto/get-province.dto";
import { GetSubregionDto } from "src/models/sub-region/dto/get-sub-region.dto";

export class GetRegionDto {
  @AutoMap()
  @ApiProperty()
  id: string;

  @AutoMap()
  @ApiProperty()
  name: string;

  @AutoMap()
  @ApiProperty()
  provinceId: string;

  @AutoMap()
  @ApiProperty()
  totalSubregions?: number;

  @AutoMap()
  @ApiProperty()
  totalIncidents?: number;

  @AutoMap()
  @ApiProperty({ type: GetSubregionDto, isArray: true })
  subregions: GetSubregionDto[];

  @AutoMap()
  @ApiProperty({ type: () => GetProvinceDto })
  province: GetProvinceDto;
}