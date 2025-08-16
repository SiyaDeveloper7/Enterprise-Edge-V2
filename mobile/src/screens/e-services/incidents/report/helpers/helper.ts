import { IncidentReportFormEnum } from "../enums/incident-report-form.enum";
import { IncidentReportFormDto } from "../models/incident-report-form.dto";

export const validateIncidentReportFormOnSubmit = (incidentReportForm: IncidentReportFormDto): { incidentReportForm: IncidentReportFormDto, invalid: boolean } => {
    const toValidate:IncidentReportFormDto = {
        // location: {
        //     value: incidentReportForm.location.value,
        //     error: validateIncidentReportForm(incidentReportForm.location.value, IncidentReportFormEnum.LOCATION)
        // },
        description: {
            value: incidentReportForm.description.value,
            error: validateIncidentReportForm(incidentReportForm.description.value, IncidentReportFormEnum.DESCRIPTION)
        },
        subregionId: {
            value: incidentReportForm.subregionId.value,
            error: null
        },
    };
    const invalid: boolean = Object.values(toValidate).some((entry) => entry.error);
    return { incidentReportForm: toValidate, invalid };
};

export const validateIncidentReportForm = (value: string, field: IncidentReportFormEnum): string | null => {
    if ([IncidentReportFormEnum.LOCATION, IncidentReportFormEnum.DESCRIPTION].includes(field) && !value) {
            const errorMessage: string = ' is required';
            if (field === IncidentReportFormEnum.LOCATION) return 'Location' + errorMessage;
            if (field === IncidentReportFormEnum.DESCRIPTION) return 'Description' + errorMessage;
    };
    return null;
};