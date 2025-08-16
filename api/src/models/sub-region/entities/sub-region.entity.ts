
import { Incident } from 'src/models/incident/entities/incident.entity';
import { Indigent } from 'src/models/indigent/entities/indigent.entity';
import { Region } from 'src/models/region/entities/region.entity';
import { User } from 'src/models/user/entities/user.entity';
import { Ward } from 'src/models/ward/entities/ward.entity';
import { CustomBaseEntity } from 'src/shared/models/custom-base.entity';
import { Entity,Column, ManyToOne, OneToMany } from 'typeorm';

@Entity()
export class Subregion extends CustomBaseEntity{
  @Column()
  name: string;
  
  @Column()
  regionId: string;

  @ManyToOne(() => Region, region => region.subregions)
  region: Region;

  @OneToMany(() => Ward, ward => ward.subregion, { cascade: true })
  wards: Ward[];

  @OneToMany(() => Incident, (incident: Incident) => incident.subregion, { cascade: ['insert', 'update', 'remove'] })
  incidents: Incident[];

  @OneToMany(() => Indigent, (i: Indigent )=> i.subregion)
  indigents: Indigent[];

  @OneToMany(() => User, (user: User) => user.subregion)
  users: User[];

}