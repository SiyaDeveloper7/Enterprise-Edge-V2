import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsBoolean, IsEnum, IsOptional, IsString, isBoolean } from "class-validator";
import { CreateHouseHoldOccupantDto } from "src/models/house-hold-occupant/dto/create-house-hold-occupant.dto";
import { HouseHoldOccupant } from "src/models/house-hold-occupant/entities/house-hold-occupant.entity";
import { CreateSupportingDocumentDto } from "src/models/supporting-document/dto/create-supporting-document.dto";
import { SupportingDocument } from "src/models/supporting-document/entities/supporting-document.entity";
import { MariageTypeEnum } from "src/shared/enums/mariage-type.enum";
import { MaritalStatusEnum } from "src/shared/enums/marital-status.enum";
 
export class CreateIndigentDto {

  @ApiProperty()
  @IsString()
  firstName: string;

  @ApiProperty()
  @IsString()
  lastName: string;

  @ApiProperty()
  @IsString()
  idNumber: string;

  @ApiProperty()
  @IsString()
  contactNumber: string;

  @ApiProperty({
    type: 'enum',
    enum: MaritalStatusEnum,
    enumName: 'MaritalStatusEnum',
  })
  @IsEnum(MaritalStatusEnum)
  maritalStatus: MaritalStatusEnum;

  @ApiProperty()
  @IsBoolean()
  houseHoldHeadPensioner: boolean;

  @ApiProperty()
  @IsBoolean()
  houseHoldHeadDisabled: boolean;

  @ApiProperty()
  @IsString()
  totalHouseHoldIncome: string;

  //DETAILS OF SPOUSE
  @ApiProperty()
  @IsString()
  spouseFirstName: string;

  @ApiProperty()
  @IsString()
  spouseLastName: string;

  @ApiProperty()
  @IsString()
  spouseIdNumber: string;

  @ApiProperty()
  @IsString()
  subregionId: string;

  @ApiProperty(({type:'enum',enum: MariageTypeEnum, enumName: 'MariageTypeEnum'}))
  @IsEnum(MariageTypeEnum)
  MariageType:MariageTypeEnum;

  // @ApiProperty({type:CreateSupportingDocumentDto, isArray:true,required: false})
  // @IsOptional()
  // @IsArray()
  // supportingDocuments: CreateSupportingDocumentDto[];

  // @ApiProperty({type:CreateHouseHoldOccupantDto, isArray:true,required: false})
  // @IsOptional()
  // @IsArray()
  // houseHoldOccupants: CreateHouseHoldOccupantDto[];

};