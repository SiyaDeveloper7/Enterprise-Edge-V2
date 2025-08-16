import { AutoMap } from '@automapper/classes';
import { Subregion } from 'src/models/sub-region/entities/sub-region.entity';
import { VotingDistrict } from 'src/models/voting-district/entities/voting-district.entity';
import { CustomBaseEntity } from 'src/shared/models/custom-base.entity';
import { Entity, Column, ManyToOne, OneToMany } from 'typeorm';

@Entity()
export class Ward extends CustomBaseEntity{
  @AutoMap()
  @Column()
  name: string;

  @ManyToOne(() => Subregion, subregion => subregion.wards)
  subregion: Subregion;

  @OneToMany(() => VotingDistrict, votingDistrict => votingDistrict.ward, { cascade: true })
  votingDistricts: VotingDistrict[];
}