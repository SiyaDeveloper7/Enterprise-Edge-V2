import { UserBiographicsFormEnum } from "../enums/user-biographics-form.enum";

export const UserBiographicsFormValidation = (field: UserBiographicsFormEnum, value: string | null, onBlur: boolean = false): string | null => {

    if (field === UserBiographicsFormEnum.FIRSTNAME || field === UserBiographicsFormEnum.LASTNAME) {
        const errorMessage: string = ' is required';
        if (value) {
            const namePattern: RegExp = /^(([A-Za-z]+[\-\']?)*([A-Za-z]+)?\s?)+([A-Za-z]+[\-\']?)*([A-Za-z]+)?$/;
            if (!namePattern.test(value)) return 'Only alphabetic characters are allowed';
            return null;
        };
        if (field === UserBiographicsFormEnum.FIRSTNAME) return 'Firstname' + errorMessage;
        if (field === UserBiographicsFormEnum.LASTNAME) return 'Lastname' + errorMessage;
    };

    if (field === UserBiographicsFormEnum.ID_NUMBER) {
        if (!value) return 'ID number is required';
        const numberPattern: RegExp = /[0-9]/;
        if (!numberPattern.test(value)) return 'ID number must be a number';
        if (onBlur) {
            const numberPattern: RegExp = /^(([0-9]{2})(0|1)([0-9])([0-3])([0-9]))([ ]?)(([0-9]{4})([ ]?)([0-1][8]([ ]?)[0-9]))?$/;
            if (!numberPattern.test(value)) return 'Invalid ID number entered';
            if (value.length !== 13) return 'ID number must be 13 digits';
        };
    };

    if (field === UserBiographicsFormEnum.CONTACT_NUMBER) {
        if (!value) return 'Contact number is required';
        if (onBlur) {
            const numberPattern: RegExp = /^(\+27|0)[6-8][0-9]{8}?$/;
            if (!numberPattern.test(value)) return `Invalid contact number entered`;
            if (value.length !== 10) return `Contact number must be 10 characters`;
        };
    };

    if (field === UserBiographicsFormEnum.EMAIL_ADDRESS) {
        if (!value) return 'Email address is required';
        if (onBlur) {
            const emailPattern: RegExp = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
            if (!emailPattern.test(value)) return 'Invalid email address entered';
        };
    };

    return null;
};