import { LatLng } from "react-native-maps";
import { CreateIncidentDto } from "../../../../../app/core/openapi";

export class IncidentReportFormDto {
    // location: { value: string, error: string | null } = { value: '', error: null };
    description: { value: string, error: string | null } = { value: '', error: null };
    subregionId: { value: string, error: string | null } = { value: '', error: null };
};

export const initalizeIncidentReportForm = (): IncidentReportFormDto => {
    return {
        // location: { value: '', error: null },
        description: { value: '', error: null },
        subregionId: { value: '', error: null }
    };
};

export const mapIncidentObject = (incidentReportForm: IncidentReportFormDto, coordinates: LatLng, userId: string): CreateIncidentDto => {
    return {
        userId,
        coordinates,
        description: incidentReportForm.description.value,
        subregionId: incidentReportForm.subregionId.value,
    };
};