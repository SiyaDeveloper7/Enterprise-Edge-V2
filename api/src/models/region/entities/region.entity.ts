import { Entity, Column, ManyToOne, OneToMany } from 'typeorm';
import { CustomBaseEntity } from 'src/shared/models/custom-base.entity';
import { Province } from 'src/models/province/entities/province.entity';
import { AutoMap } from '@automapper/classes';
import { Subregion } from 'src/models/sub-region/entities/sub-region.entity';

@Entity()
export class Region extends CustomBaseEntity {

  @AutoMap()
  @Column()
  name: string;

  @AutoMap()
  @Column()
  provinceId: string;

  @AutoMap()
  @ManyToOne(() => Province, province => province.regions)
  province: Province;

  @OneToMany(() => Subregion, (subregion: Subregion) => subregion.region, {
    cascade: true
  },
  )
  subregions: Subregion[];
}