import { FilesDto } from "../../../../../../models/files.dto";
import { FileTypeEnum } from "../../../../../../shared/enums/file-type.enum";

export const initializeFiles = (): FilesDto => {
    return {
        birthCertificate: {
            fileType: FileTypeEnum.BIRTH_CERTIFICATE,
            name: null,
            uri: null
        },
        proofOfResidence: {
            fileType: FileTypeEnum.PROOF_OF_RESIDENCE,
            name: null,
            uri: null
        },
        mothersIdCopy: {
            fileType: FileTypeEnum.MOTHER_ID_COPY,
            name: null,
            uri: null
        },
    };
};

export const initializeApplyLoanFiles = (): FilesDto => {
    return {
        birthCertificate: {
            fileType: FileTypeEnum.BIRTH_CERTIFICATE,
            name: null,
            uri: null
        },
        mothersIdCopy: {
            fileType: FileTypeEnum.MOTHER_ID_COPY,
            name: null,
            uri: null
        },
        proofOfIncome: {
            fileType: FileTypeEnum.PROOF_OF_INCOME,
            name: null,
            uri: null
        },
        idCopy: {
            fileType: FileTypeEnum.ID_COPY,
            name: null,
            uri: null
        },
        proofOfResidence: {
            fileType: FileTypeEnum.PROOF_OF_RESIDENCE,
            name: null,
            uri: null
        }
    };
};
