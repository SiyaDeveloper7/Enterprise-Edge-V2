import { Column, Entity } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { PaymentStatusEnum } from 'src/shared/enums/payment-status.enum';

@Entity()
export class Payment extends CustomBaseEntity {
  @AutoMap()
  @Column()
  amount: number;

  @AutoMap()
  @Column()
  item: string;

  @AutoMap()
  @Column()
  memberId: string;

  @AutoMap()
  @Column()
  status: PaymentStatusEnum;

  @AutoMap()
  @Column()
  emailAddress: string;

}