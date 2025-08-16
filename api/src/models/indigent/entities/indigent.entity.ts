import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';
import { SupportingDocument } from 'src/models/supporting-document/entities/supporting-document.entity';
import { HouseHoldOccupant } from 'src/models/house-hold-occupant/entities/house-hold-occupant.entity';
import { Subregion } from 'src/models/sub-region/entities/sub-region.entity';

@Entity()
export class Indigent extends CustomBaseEntity {

  // DEMOGRAPHIC INFORMATION OF APPLICANT
  @AutoMap()
  @Column()
  firstName: string;

  @AutoMap()
  @Column()
  lastName: string;

  @AutoMap()
  @Column()
  idNumber: string;

  @AutoMap()
  @Column({default:null})
  subregionId: string;

  @AutoMap()
  @Column()
  contactNumber: string;

  @AutoMap()
  @Column()
  maritalStatus: string;

  @AutoMap()
  @Column()
  houseHoldHeadPensioner: boolean;

  @AutoMap()
  @Column()
  houseHoldHeadDisabled: boolean;

  @AutoMap()
  @Column()
  totalHouseHoldIncome: string;

  //DETAILS OF SPOUSE
  @AutoMap()
  @Column()
  spouseFirstName: string;

  @AutoMap()
  @Column()
  spouseLastName: string;

  @AutoMap()
  @Column()
  spouseIdNumber: string;

  @AutoMap()
  @Column()
  MariageType:string;


  @OneToMany(() => SupportingDocument, (s: SupportingDocument) => s.indigent, { cascade: ['insert', 'update', 'remove'] })
  supportingDocuments: SupportingDocument[];

  @OneToMany(() => HouseHoldOccupant, (h: HouseHoldOccupant )=> h.indigent)
  houseHoldOccupants: HouseHoldOccupant[];
  
  @ManyToOne(() => Subregion, (subregion: Subregion) => subregion.indigents)
  subregion: Subregion;

};