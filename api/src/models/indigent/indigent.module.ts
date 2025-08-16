import { Module } from '@nestjs/common';
import { IndigentService } from './indigent.service';
import { IndigentController } from './indigent.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Indigent } from './entities/indigent.entity';
import { IndigentProfile } from '../../shared/profiles/indigent.profile';

@Module({
  imports: [
    TypeOrmModule.forFeature([Indigent]),
  ],
  controllers: [IndigentController],
  providers: [IndigentService, IndigentProfile],
})
export class IndigentModule {}