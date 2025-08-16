import { CreateHouseHoldOccupantDto, CreateIndigentDto, MariageTypeEnum, MaritalStatusEnum } from "../../../app/core/openapi";
import { FilesDto } from "../../../models/files.dto";
import { IndigentFilesDto } from "../../../models/indigent-file.dto";
import { FileTypeEnum } from "../../../shared/enums/file-type.enum";


export const initializeBiographicsForm = (): CreateIndigentDto  => {
    return {
        firstName: '',
        lastName: '',
        idNumber:'',
        contactNumber: '',
        maritalStatus:MaritalStatusEnum.Single,
        houseHoldHeadDisabled:false,
        houseHoldHeadPensioner:false,
        totalHouseHoldIncome:'',
        spouseFirstName:'',
        spouseLastName:'',
        spouseIdNumber:'',
        MariageType: MariageTypeEnum.NotMarried,
        subregionId:''
    };
};


export const initializeHouseHoldOccupantsForm = ():CreateHouseHoldOccupantDto  => {
    return {
        firstName: '',
        lastName: '',
        age:'',
        income: '',
        indigentId: '',
    };
};

export const initializeIndigentFiles = (): IndigentFilesDto => {
    return {
        idCopy: {
            fileType: FileTypeEnum.ID_COPY,
            name: null,
            uri: null
        },
        proofOfIncome: {
            fileType: FileTypeEnum.PROOF_OF_INCOME,
            name: null,
            uri: null
        },
       consentForIncomeVerification: {
            fileType: FileTypeEnum.CONSENT_FOR_INCOME_VERIFICATION,
            name: null,
            uri: null
        },
    };
};