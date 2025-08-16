import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { Eservice } from 'src/models/eservice/entities/eservice.entity';
import { User } from 'src/models/user/entities/user.entity';

@Entity()
export class PurchaseEService extends CustomBaseEntity {
  @AutoMap()
  @Column()
  amount: number;

  @AutoMap()
  @Column()
  itemName: string;

   @AutoMap()
  @Column()
  reference: string;

  @AutoMap()
  @Column()
  userId: string;

  @AutoMap()
  @Column()
  eserviceId: string;

  @AutoMap()
  @Column()
  emailAddress: string;

  @ManyToOne(() => User, (user: User) => user.purchaseEServices)
  @JoinColumn()
  user: User;

  @ManyToOne(() => Eservice, (eservice: Eservice) => eservice.purchaseEServices)
  @JoinColumn()
  eservice: Eservice;
}