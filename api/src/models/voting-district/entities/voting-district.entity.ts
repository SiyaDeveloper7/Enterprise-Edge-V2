import { AutoMap } from '@automapper/classes';
import { Ward } from 'src/models/ward/entities/ward.entity';
import { CustomBaseEntity } from 'src/shared/models/custom-base.entity';
import { Entity,Column, ManyToOne } from 'typeorm';

@Entity()
export class VotingDistrict extends CustomBaseEntity{
  @AutoMap()
  @Column()
  name: string;

  @AutoMap()
  @Column({ unique: true })
  code: string;

  @AutoMap()
  @ManyToOne(() => Ward, ward => ward.votingDistricts)
  ward: Ward;
}