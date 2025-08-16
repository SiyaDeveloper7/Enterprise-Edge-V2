import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class InviteMemberDto{
      @ApiProperty()
      @IsString()
      emailAddress: string;
}