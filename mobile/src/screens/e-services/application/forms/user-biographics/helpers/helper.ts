import { UserBiographicsFormDto } from "../../../../../../models/forms/user-biographics-form.dto";

export const initializeUserBiographicsForm = (): UserBiographicsFormDto => {
    return {
        firstName: { value: '', error: '' },
        lastName: { value: '', error: '' },
        idNumber: { value: '', error: '' },
        contactNumber: { value: '', error: '' },
        emailAddress: { value: '', error: '' },
    };
};