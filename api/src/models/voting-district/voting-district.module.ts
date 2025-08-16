import { Module } from '@nestjs/common';
import { VotingDistrictService } from './voting-district.service';
import { VotingDistrictController } from './voting-district.controller';
import { VotingDistrict } from './entities/voting-district.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ward } from '../ward/entities/ward.entity';
import { VotingDistrictProfile } from 'src/shared/profiles/voting-district.profile';

@Module({
  imports: [
    TypeOrmModule.forFeature([Ward, VotingDistrict]),
  ],
  controllers: [VotingDistrictController],
  providers: [VotingDistrictService,VotingDistrictProfile]
})
export class VotingDistrictModule {}
