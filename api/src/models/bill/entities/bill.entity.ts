import { Column, Entity, ManyToOne } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { BillingType } from 'src/models/billing-type/entities/billing-type.entity';
import { BillStatusEnum } from 'src/shared/enums/bill-status.enum';
import * as moment from "moment-timezone";

@Entity()
export class Bill extends CustomBaseEntity {

  @AutoMap()
  @Column()
  title: string;

  @AutoMap()
  @Column(
    {
      type: 'timestamp',
      default: () => 'CURRENT_TIMESTAMP',
      transformer: {
          from: (value) => moment(value).tz('Africa/Johannesburg').toDate(),
          to: (value) => moment(value).tz('Africa/Johannesburg').format()
      }
  }
  )
  date: Date;

  @AutoMap()
  @Column()
  billTypeId: string;

  @AutoMap()
  @Column({default:0})
  amount: number;

  @AutoMap()
  @Column({default:BillStatusEnum.Pending})
  status:BillStatusEnum

  @ManyToOne(() => BillingType, (b: BillingType )=> b.bills)
  billType: BillingType;

};