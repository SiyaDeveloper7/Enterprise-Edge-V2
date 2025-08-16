import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";
import { GetFilterDto } from "src/shared/models/get-filter.dto";

export class GetUploadFilterDto extends GetFilterDto {

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  incidentId: string;

};