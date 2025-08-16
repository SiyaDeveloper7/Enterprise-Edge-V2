import { UserGeographicsFormEnum } from "../enums/user-geographics-form.enum";

export const UserGeographicsFormValidation = (field: UserGeographicsFormEnum, value: string | null, onBlur: boolean = false): string | null => {

    if (field === UserGeographicsFormEnum.ADDRESS_LINE1 && !value) return 'Address Line 1 is required';

    if (field === UserGeographicsFormEnum.CITY && !value) return 'City is required';

    if (field === UserGeographicsFormEnum.PROVINCE && !value) return 'Province is required';

    if (field === UserGeographicsFormEnum.POSTAL_CODE) {
        const numberPattern: RegExp = /[0-9]/;
        if (!value && onBlur) return 'Postal code is required';
        if (value && !numberPattern.test(value)) return 'Postal code must be a number';
    };

    return null;
};
