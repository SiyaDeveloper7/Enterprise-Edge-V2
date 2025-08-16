import { Column, Entity } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { MemberStatus } from 'src/shared/enums/member-status.enum';

@Entity()
export class Member extends CustomBaseEntity {
  @AutoMap()
  @Column()
  membershipNumber: string;

  @AutoMap()
  @Column()
  title: string;

  @AutoMap()
  @Column()
  gender: string;

  @AutoMap()
  @Column()
  firstName: string;

  @AutoMap()
  @Column()
  lastName: string;

  @AutoMap()
  @Column()
  language: string;

  @AutoMap()
  @Column()
  race: string;

  @AutoMap()
  @Column()
  nationality: string;

  @AutoMap()
  @Column()
  dateOfBirth: string;

  @AutoMap()
  @Column()
  idNumber: string;

  @AutoMap()
  @Column({ default: false })
  disability: string;

  @AutoMap()
  @Column()
  emailAddress: string;

  @AutoMap()
  @Column()
  votingStation: string;

  @AutoMap()
  @Column()
  mobileNumber: string;

  @AutoMap()
  @Column()
  subregion: string;

  @AutoMap()
  @Column()
  region: string;

  @AutoMap()
  @Column()
  residentialAddress: string;

  @AutoMap()
  @Column()
  postalCode: string;

  @AutoMap()
  @Column()
  province: string;

  @AutoMap()
  @Column({ nullable: true })
  payed: string;

  @AutoMap()
  @Column({ nullable: false, default: MemberStatus.INVALID })
  status: string;

  @AutoMap()
  @Column({ type: 'text', nullable: true })
  proofOfPaymentUrl: string;

  @AutoMap()
  @Column({ nullable: true })
  photoUrl: string;

  @AutoMap()
  @Column({ nullable: true })
  wardNumber: string;
}
