import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { User } from 'src/models/user/entities/user.entity';
import { Upload } from 'src/models/upload/entities/upload.entity';
import { CreateCoordinatesDto } from 'src/shared/models/coordinate.dto';
import { IncidentStatusEnum } from '../enums/incident-status.enum';
import { Subregion } from 'src/models/sub-region/entities/sub-region.entity';

@Entity()
export class Incident extends CustomBaseEntity {

  @AutoMap()
  @Column({ type: 'longtext' })
  description: string;

  @AutoMap()
  @Column()
  status: IncidentStatusEnum = IncidentStatusEnum.NEW;

  @AutoMap()
  @Column()
  userId: string;

  @AutoMap()
  @Column()
  subregionId: string;

  @AutoMap()
  @Column({ type: 'json' })
  coordinates: CreateCoordinatesDto;

  @AutoMap()
  @Column()
  reference: string;

  @ManyToOne(() => User, (user: User) => user.incidents, { onDelete: 'CASCADE' })
  @JoinColumn()
  user: User;

  @OneToMany(() => Upload, (upload: Upload) => upload.incident, { cascade: ['insert', 'update', 'remove'] })
  uploads: Upload[];
  
  @ManyToOne(() => Subregion, (subregion: Subregion) => subregion.incidents, { onDelete: 'CASCADE' })
  @JoinColumn()
  subregion: Subregion;

};