import { GetEmployeePrimaryCareDto } from '@openapi/model/getEmployeePrimaryCareDto';
import { GetEmployeeEmergencyCareDto } from '@openapi/model/getEmployeeEmergencyCareDto';
import { GetEmployeeMedicalVoucherDto } from '@openapi/model/getEmployeeMedicalVoucherDto';
import { GetEmployeeMedicalSchemeDto } from '@openapi/model/getEmployeeMedicalSchemeDto';
import { GetEmployeeGapCoverDto } from '@openapi/model/getEmployeeGapCoverDto';

export type NeedAnalysisType =
    | GetEmployeePrimaryCareDto
    | GetEmployeeEmergencyCareDto
    | GetEmployeeMedicalVoucherDto
    | GetEmployeeMedicalSchemeDto
    | GetEmployeeGapCoverDto;
