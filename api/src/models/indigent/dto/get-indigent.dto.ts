import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { GetHouseHoldOccupantDto } from "src/models/house-hold-occupant/dto/get-house-hold-occupant.dto";
import { GetSupportingDocumentDto } from "src/models/supporting-document/dto/get-supporting-document.dto";
import { MariageTypeEnum } from "src/shared/enums/mariage-type.enum";
import { MaritalStatusEnum } from "src/shared/enums/marital-status.enum";

export class GetIndigentDto {

  @AutoMap()
  @ApiProperty()
  id: string;

  @AutoMap()
  @ApiProperty()
  firstName: string;

  @AutoMap()
  @ApiProperty()
  lastName: string;

  @AutoMap()
  @ApiProperty()
  idNumber: string;

  @AutoMap()
  @ApiProperty()
  created_at: string;

  @AutoMap()
  @ApiProperty()
  subregionId: string

  @AutoMap()
  @ApiProperty()
  contactNumber: string;

  @AutoMap()
  @ApiProperty({
    type: 'enum',
    enum: MaritalStatusEnum,
    enumName: 'MaritalStatusEnum',
  })
  maritalStatus: MaritalStatusEnum;

  @AutoMap()
  @ApiProperty()
  houseHoldHeadPensioner: boolean;

  @AutoMap()
  @ApiProperty()
  houseHoldHeadDisabled: boolean;

  @AutoMap()
  @ApiProperty()
  totalHouseHoldIncome: string;

  //DETAILS OF SPOUSE
  @AutoMap()
  @ApiProperty()
  spouseFirstName: string;

  @AutoMap()
  @ApiProperty()
  spouseLastName: string;

  @AutoMap()
  @ApiProperty()
  spouseIdNumber: string;

  @AutoMap()
  @ApiProperty(({type:'enum',enum: MariageTypeEnum, enumName: 'MariageTypeEnum'}))
  MariageType:MariageTypeEnum;

  @AutoMap()
  @ApiProperty({type:GetSupportingDocumentDto, isArray:true})
  supportingDocuments: GetSupportingDocumentDto[];

  @AutoMap()
  @ApiProperty({type:GetHouseHoldOccupantDto, isArray:true})
  houseHoldOccupants: GetHouseHoldOccupantDto[];

};