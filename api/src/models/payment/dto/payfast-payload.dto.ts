import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString} from "class-validator";

export class PayFastPayLoadDto {

    @ApiProperty()
    @IsString()
    m_payment_id: string;

    @ApiProperty()
    @IsNumber()
    amount: number;

    @ApiProperty()
    @IsString()
    item_name: string;

    @ApiProperty()
    @IsString()
    name_last: string;

    @ApiProperty()
    @IsString()
    name_first: string;

    @ApiProperty()
    @IsString()
    email_address: string;
};
