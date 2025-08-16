import { CreateHouseHoldOccupantsFormEnum } from "../../e-services/application/forms/user-biographics/enums/create-house-hold-occupants.enum";
import { CreateIndigentFormEnum } from "../../e-services/application/forms/user-biographics/enums/create-indigent-form.enum";


export const FormValidation = (field: CreateIndigentFormEnum|CreateHouseHoldOccupantsFormEnum, value: string | null, onBlur: boolean = true): string | null => {

    if (field === CreateIndigentFormEnum.FIRSTNAME 
        || field === CreateIndigentFormEnum.LASTNAME
        || field === CreateIndigentFormEnum.SPOUSE_FIRST_NAME
        || field === CreateIndigentFormEnum.SPOUSE_LAST_NAME) {
        const errorMessage: string = ' is required';
        if (value) {
            const namePattern: RegExp = /^(([A-Za-z]+[\-\']?)*([A-Za-z]+)?\s?)+([A-Za-z]+[\-\']?)*([A-Za-z]+)?$/;
            if (!namePattern.test(value)) return 'Only alphabetic characters are allowed';
            return null;
        };
        if (field === CreateIndigentFormEnum.FIRSTNAME) return 'Firstname' + errorMessage;
        if (field === CreateIndigentFormEnum.LASTNAME) return 'Lastname' + errorMessage;
    };

    if (field === CreateIndigentFormEnum.ID_NUMBER||field === CreateIndigentFormEnum.SPOUSE_ID_NUMBER) {
        if (!value) return 'ID number is required';
        const numberPattern: RegExp = /[0-9]/;
        if (!numberPattern.test(value)) return 'ID number must be a number';
        if (onBlur) {
            const numberPattern: RegExp = /^(([0-9]{2})(0|1)([0-9])([0-3])([0-9]))([ ]?)(([0-9]{4})([ ]?)([0-1][8]([ ]?)[0-9]))?$/;
            if (!numberPattern.test(value)) return 'Invalid ID number entered';
            if (value.length !== 13) return 'ID number must be 13 digits';
        };
    };

    if (field === CreateIndigentFormEnum.CONTACT_NUMBER) {
       
        if (!value) return 'Contact number is required';
        if (onBlur) {
            const numberPattern: RegExp = /^(\+27|0)[6-8][0-9]{8}?$/;
            if (!numberPattern.test(value)) return `Invalid contact number entered`;
            if (value.length !== 10) return `Contact number must be 10 characters`;
        };
    };

    if (field === CreateIndigentFormEnum.MARITAL_STATUS) {
        if (!value) return 'Marital status is required';
    }

    return null;
};