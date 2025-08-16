import { Column, Entity, ManyToOne } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { Indigent } from 'src/models/indigent/entities/indigent.entity';

@Entity()
export class HouseHoldOccupant extends CustomBaseEntity {

  @AutoMap()
  @Column()
  firstName: string;

  @AutoMap()
  @Column()
  lastName: string;

  @AutoMap()
  @Column()
  age: string;

  @AutoMap()
  @Column()
  income: string;

  @AutoMap()
  @Column()
  indigentId: string;

  @ManyToOne(() => Indigent, (i: Indigent) => i.houseHoldOccupants, { onDelete: 'CASCADE' })
  indigent: Indigent;

};