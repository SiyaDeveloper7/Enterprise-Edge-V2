import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { IsNumber } from "class-validator";

export class CreateCoordinatesDto {

    @ApiProperty()
    @IsNumber()
    latitude: number;
    
    @ApiProperty()
    @IsNumber()
    longitude: number;

};

export class GetCoordinatesDto {

    @AutoMap()
    @ApiProperty()
    latitude: number;
    
    @AutoMap()
    @ApiProperty()
    longitude: number;

};