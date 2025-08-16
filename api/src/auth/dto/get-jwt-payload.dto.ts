import { GetUserDto } from "src/models/user/dto/get-user.dto";

export class GetJwtPayloadDto extends GetUserDto {

    exp: number;
    iss : string;

};