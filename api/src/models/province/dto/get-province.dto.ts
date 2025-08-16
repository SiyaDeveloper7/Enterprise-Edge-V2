import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { GetRegionDto } from 'src/models/region/dto/get-region.dto';

export class GetProvinceDto {
  @AutoMap()
  @ApiProperty()
  id: string;

  @AutoMap()
  @ApiProperty()
  name: string;

  @AutoMap()
  @ApiProperty()
  totalRegions?: number;

  @AutoMap()
  @ApiProperty()
  totalIncidents?: number;

  @AutoMap()
  @ApiProperty({ type: GetRegionDto, isArray: true })
  regions: GetRegionDto[];
}
