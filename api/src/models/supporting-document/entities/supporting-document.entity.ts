import { Column, Entity, ManyToOne } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { Indigent } from 'src/models/indigent/entities/indigent.entity';
import { UserEservicesEservice } from '../../eservice/entities/user-eservice.entity';
import { SupportingDocumentEnum } from 'src/shared/enums/supporting-document.enum';

@Entity()
export class SupportingDocument extends CustomBaseEntity {
  @AutoMap()
  @Column()
  name: string | SupportingDocumentEnum;

  @AutoMap()
  @Column({ type: 'json', nullable: true })
  document: any;

  @AutoMap()
  @Column({ nullable: true })
  indigentId: string;

  @AutoMap()
  @Column({ nullable: true })
  userEservicesEserviceId: string;

  @AutoMap()
  @Column({ nullable: true })
  url: string;

  @ManyToOne(() => Indigent, (i: Indigent) => i.supportingDocuments, {
    onDelete: 'CASCADE',
  })
  indigent: Indigent;

  @ManyToOne(
    () => UserEservicesEservice,
    (eservice: UserEservicesEservice) => eservice.supportingDocuments,
    {
      onDelete: 'CASCADE',
    },
  )
  eservice: UserEservicesEservice;
}
