import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { User } from '../../user/entities/user.entity';
import { Eservice } from './eservice.entity';
import { SupportingDocument } from '../../supporting-document/entities/supporting-document.entity';

@Entity()
export class UserEservicesEservice extends CustomBaseEntity {
  @Column()
  userId: string;

  @Column()
  eserviceId: string;

  @ManyToOne(() => User, (user: User) => user.eservices)
  user: User;

  @ManyToOne(() => Eservice, (eservice: Eservice) => eservice.users)
  eservice: Eservice;

  @OneToMany(() => SupportingDocument, (document: SupportingDocument) => document.eservice)
  supportingDocuments: SupportingDocument[];
}
