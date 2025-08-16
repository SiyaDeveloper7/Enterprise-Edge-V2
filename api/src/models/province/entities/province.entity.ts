import { Column, Entity, OneToMany, Unique } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { Region } from 'src/models/region/entities/region.entity';
import { ProvinceEnum } from 'src/shared/enums/province.enum';

@Entity()
@Unique(['name'])
export class Province extends CustomBaseEntity {
  @AutoMap()
  @Column({
    type: 'enum',
    enum: ProvinceEnum
  })
  name: ProvinceEnum;

  @OneToMany(() => Region, region => region.province, { cascade: true })
  regions: Region[];
}
