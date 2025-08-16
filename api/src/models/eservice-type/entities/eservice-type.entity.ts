import { Column, Entity, OneToMany } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { Eservice } from 'src/models/eservice/entities/eservice.entity';

@Entity()
export class EserviceType extends CustomBaseEntity {
  @AutoMap()
  @Column()
  name: string;

  @AutoMap()
  @Column({ type: 'text' })
  description: string;

  @OneToMany(() => Eservice, (eservice: Eservice) => eservice.eserviceType)
  eservices: Eservice[];
}