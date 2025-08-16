import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { Incident } from 'src/models/incident/entities/incident.entity';

@Entity()
export class Upload extends CustomBaseEntity {

  @AutoMap()
  @Column()
  name: string;

  @AutoMap()
  @Column()
  url: string;

  @AutoMap()
  @Column({ nullable: true })
  incidentId: string;
  
  @ManyToOne(() => Incident, (incident: Incident) => incident.uploads, { onDelete: 'CASCADE', nullable: true })
  @JoinColumn()
  incident: Incident;

};