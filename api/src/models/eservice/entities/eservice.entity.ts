import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { UserEservicesEservice } from './user-eservice.entity';
import { Partner } from 'src/models/partner/entities/partner.entity';
import { EserviceType } from 'src/models/eservice-type/entities/eservice-type.entity';
import { Payment } from 'src/models/payment/entities/payment.entity';
import { PurchaseEService } from 'src/models/purchase-e-service/entities/purchase-e-service.entity';
import { Benefit } from '../dto/create-eservice.dto';

@Entity()
export class Eservice extends CustomBaseEntity {
  @AutoMap()
  @Column()
  name: string;

  @AutoMap()
  @Column({ nullable: true })
  description: string;

  @AutoMap()
  @Column({ nullable: true })
  websiteUrl: string;

  @AutoMap()
  @Column({ nullable: true })
  partnerId: string;

  @AutoMap()
  @Column({ nullable: true })
  eserviceTypeId: string;

  @AutoMap()
  @Column({ nullable: true })
  price: number;

  @AutoMap()
  @Column({ type: 'json' })
  benefits: Benefit[];

  @OneToMany(() => UserEservicesEservice, (userEservice: UserEservicesEservice) => userEservice.eservice)
  users: UserEservicesEservice[];

  @ManyToOne(() => Partner, (partner: Partner) => partner.eservices)
  @JoinColumn()
  partner: Partner;

  @ManyToOne(() => EserviceType, (eserviceType: EserviceType) => eserviceType.eservices)
  @JoinColumn()
  eserviceType: EserviceType;

  @OneToMany(() => PurchaseEService, (purchaseEService: PurchaseEService) => purchaseEService.eservice)
  purchaseEServices: PurchaseEService[];
}
