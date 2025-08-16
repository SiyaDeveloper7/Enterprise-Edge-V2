import { Column, Entity, OneToMany } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { User } from '../../user/entities/user.entity';

@Entity()
export class Role extends CustomBaseEntity {
  @AutoMap()
  @Column()
  name: string;

  @OneToMany(() => User, (user: User) => user.role)
  users: User[];
}
