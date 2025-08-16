import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToOne,
  OneToMany,
  TableInheritance,
} from 'typeorm';

import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { Role } from '../../role/entities/role.entity';
import * as bcryt from 'bcryptjs';
import { Incident } from 'src/models/incident/entities/incident.entity';
import { UserEservicesEservice } from 'src/models/eservice/entities/user-eservice.entity';
import { BillingType } from 'src/models/billing-type/entities/billing-type.entity';
import { Subregion } from 'src/models/sub-region/entities/sub-region.entity';
import { Payment } from 'src/models/payment/entities/payment.entity';
import { PurchaseEService } from 'src/models/purchase-e-service/entities/purchase-e-service.entity';

@Entity()
@TableInheritance({ column: { type: 'varchar', name: 'type' } })
export class User extends CustomBaseEntity {
  @AutoMap()
  @Column()
  roleId: string;

  @AutoMap()
  @Column()
  subregionId: string;

  @AutoMap()
  @Column()
  firstName: string;

  @AutoMap()
  @Column()
  lastName: string;

  @AutoMap()
  @Column()
  phoneNumber: string;

  @AutoMap()
  @Column({ type: 'varchar', default: 'Admin' })
  type: string;

  @AutoMap()
  @Column()
  password: string;

  @AutoMap()
  @Column()
  emailAddress: string;

  @AutoMap()
  @Column()
  salt: string;
  
  @ManyToOne(() => Role, (role: Role) => role.users, { onDelete: 'CASCADE' })
  @JoinColumn()
  role: Role;
  
  @OneToMany(() => Incident, (incident: Incident) => incident.user, { cascade: ['insert', 'update', 'remove'] })
  incidents: Incident[];
  
  @ManyToOne(() => Subregion, (subregion: Subregion) => subregion.users)
  subregion: Subregion;
  
  @OneToMany(() => UserEservicesEservice, (eservice: UserEservicesEservice) => eservice.user)
  @JoinTable()
  eservices: UserEservicesEservice[];
  
  @OneToMany(() => BillingType, (b: BillingType )=> b.user)
  billTypes: BillingType[];

  @OneToMany(() => PurchaseEService, (purchaseEService: PurchaseEService) => purchaseEService.user)
  purchaseEServices: PurchaseEService[];

  async validatePassword(password: string): Promise<boolean> {
    const hash = await bcryt.hash(password, this.salt);
    return hash === this.password;
  }
}
