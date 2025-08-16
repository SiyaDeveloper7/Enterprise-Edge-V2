import { Module } from '@nestjs/common';
import { EserviceTypeService } from './eservice-type.service';
import { EserviceTypeController } from './eservice-type.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EserviceType } from './entities/eservice-type.entity';
import { EserviceTypeProfile } from '../../shared/profiles/eservice-type.profile';

@Module({
  imports: [
    TypeOrmModule.forFeature([EserviceType]),
  ],
  controllers: [EserviceTypeController],
  providers: [EserviceTypeService, EserviceTypeProfile],
})
export class EserviceTypeModule {}