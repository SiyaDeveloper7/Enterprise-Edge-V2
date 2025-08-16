import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserModule } from 'src/models/user/user.module';
import { RoleModule } from 'src/models/role/role.module';

@Module({
  imports: [
    UserModule,
    RoleModule
  ],
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {}
