import { UserGeographicsFormDto } from "../../../../../../models/forms/user-geographics-form.dto";

export const initializeUserGeographicsForm = (): UserGeographicsFormDto => {
  return {
    addressLine1: { value: '', error: '' },
    addressLine2: { value: '' },
    city: { value: '', error: '' },
    province: { value: '', error: '' },
    postalCode: { value: '', error: '' },
  };
};