import { Column, Entity, ManyToOne } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { Province } from 'src/models/province/entities/province.entity';

@Entity()
export class Branch extends CustomBaseEntity {
  @AutoMap()
  @Column()
  name: string;

 
}
