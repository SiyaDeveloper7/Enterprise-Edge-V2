import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class BillTypeFilterDto{
    @ApiProperty()
    @IsString()
    userId:string;
}