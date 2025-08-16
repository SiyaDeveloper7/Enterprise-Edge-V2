import { ApiProperty } from '@nestjs/swagger';
import {
  AfterUpdate,
  BaseEntity,
  Column,
  PrimaryGeneratedColumn,
} from 'typeorm';
import * as moment from 'moment-timezone';
import { AutoMap } from '@automapper/classes';

export class CustomBaseEntity extends BaseEntity {
  @ApiProperty()
  @AutoMap()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @AutoMap()
  @ApiProperty()
  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    transformer: {
      from: (value) => moment(value).tz('Africa/Johannesburg').toDate(),
      to: (value) => moment(value).tz('Africa/Johannesburg').format(),
    },
  })
  created_at: Date;

  @ApiProperty()
  @Column({
    type: 'timestamp',
    nullable: true,
    transformer: {
      from: (value) => moment(value).tz('Africa/Johannesburg').toDate(),
      to: (value) => moment(value).tz('Africa/Johannesburg').format(),
    },
    select: false,
  })
  updated_at: Date;

  @ApiProperty()
  @Column({ type: 'boolean', default: true, select: false })
  isActive: boolean;

  @ApiProperty()
  @Column({ type: 'boolean', default: false, select: false })
  isDeleted: boolean;

  @AfterUpdate()
  updateColumn() {
    this.updated_at = new Date();
  }
}
