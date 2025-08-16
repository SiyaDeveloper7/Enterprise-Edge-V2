import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ExtractJwt, Strategy } from "passport-jwt";
import { PassportStrategy } from "@nestjs/passport"
import { UserService } from "src/models/user/user.service";
import { GetUserDto } from "src/models/user/dto/get-user.dto";
import { GetJwtPayloadDto } from "../dto/get-jwt-payload.dto";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {

    constructor(
        private readonly userService: UserService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: process.env.JWT_SECRET
        });
    }

    validate = async (payload: GetJwtPayloadDto): Promise<boolean> => {
        const { id, exp, iss } = payload
        if(iss !== process.env.JWT_ISSUER) throw new UnauthorizedException();
        if(Date.now() > exp * 1000) throw new UnauthorizedException('Your session has expired');
        const user: GetUserDto = await this.userService.findOne(id);
        if(!user) throw new UnauthorizedException();
        return true;
    };

};
