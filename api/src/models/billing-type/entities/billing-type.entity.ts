import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { Bill } from 'src/models/bill/entities/bill.entity';
import { User } from 'src/models/user/entities/user.entity';

@Entity()
export class BillingType extends CustomBaseEntity {

  @AutoMap()
  @Column()
  title: string;

  @AutoMap()
  @Column()
  userId: string;

  @OneToMany(() => Bill, (b: Bill )=> b.billType)
  bills: Bill[];

  @ManyToOne(() => User, (u: User )=> u.billTypes)
  user: User;

};