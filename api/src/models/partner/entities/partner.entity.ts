import { Column, Entity, OneToMany } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { Eservice } from 'src/models/eservice/entities/eservice.entity';

@Entity()
export class Partner extends CustomBaseEntity {
  @AutoMap()
  @Column()
  name: string;

  @AutoMap()
  @Column()
  description: string;

  @AutoMap()
  @Column({ nullable: true })
  imageUrl: string;

  @OneToMany(() => Eservice, (eservice: Eservice) => eservice.partner)
  eservices: Eservice[];
}