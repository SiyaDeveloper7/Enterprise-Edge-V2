import { RegisterFormEnum } from "../enums/register-form.enum";
import { RegisterFormModel } from "../models/register-form.model";

export const validateRegisterFormOnSubmit = (user: RegisterFormModel): { user: RegisterFormModel, invalid: boolean } => {
    const toValidate: RegisterFormModel = {
        firstName: {
            value: user.firstName.value,
            error: validateRegisterForm(user.firstName.value, RegisterFormEnum.FIRSTNAME)
        },
        lastName: {
            value: user.lastName.value,
            error: validateRegisterForm(user.lastName.value, RegisterFormEnum.LASTNAME)
        },
        phoneNumber: {
            value: user.phoneNumber.value,
            error: validateRegisterForm(user.phoneNumber.value, RegisterFormEnum.PHONE_NUMBER, true)
        },
        emailAddress: {
            value: user.emailAddress.value,
            error: validateRegisterForm(user.emailAddress.value, RegisterFormEnum.EMAIL_ADDRESS, true)
        },
        password: {
            value: user.password.value,
            error: validateRegisterForm(user.password.value, RegisterFormEnum.PASSWORD, true)
        },
        subregionId: {
            value: user.subregionId.value,
            error: validateRegisterForm(user.subregionId.value, RegisterFormEnum.SUB_REGION)
        },
        provinceId: {
            value: user.provinceId.value,
            error: validateRegisterForm(user.provinceId.value, RegisterFormEnum.PROVINCE),
        },
    };
    const invalid: boolean = Object.values(toValidate).some((entry) => entry.error);
    return { user: toValidate, invalid };
};

export const validateRegisterForm = (value: string, field: RegisterFormEnum, onBlur: boolean = false): string | null => {
    if ([RegisterFormEnum.FIRSTNAME, RegisterFormEnum.LASTNAME].includes(field)) {
        if (value.length > 0) {
            const namePattern: RegExp = /^(([A-Za-z]+[\-\']?)*([A-Za-z]+)?\s?)+([A-Za-z]+[\-\']?)*([A-Za-z]+)?$/;
            if (!namePattern.test(value)) return 'Only alphabetic characters are allowed';
        } else {
            const errorMessage: string = ' is required';
            if (field === RegisterFormEnum.FIRSTNAME) return 'Firstname' + errorMessage;
            if (field === RegisterFormEnum.LASTNAME) return 'Lastname' + errorMessage;
        };
    };
    if (field === RegisterFormEnum.PHONE_NUMBER) {
        if (!value) return 'Phone number is required';
        if (onBlur) {
            const numberPattern: RegExp = /^(\+27|0)[6-8][0-9]{8}?$/;
            if (!numberPattern.test(value)) return `Invalid phone number entered`;
            if (value.length !== 10) return `Phone number must be 10 characters`;
        };
    };
    if (field === RegisterFormEnum.EMAIL_ADDRESS) {
        if (!value) return 'Email address is required';
        if (onBlur) {
            const emailPattern: RegExp = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
            if (!emailPattern.test(value)) return 'Invalid email address entered';
        };
    };
    if (field === RegisterFormEnum.PASSWORD) {
        if (!value) return 'Password is required';
        // if (onBlur) {
        //     const passwordPattern: RegExp = /^(?=(.*[a-z]){3,})(?=(.*[A-Z]){2,})(?=(.*[0-9]){2,})(?=(.*[!@#$%^&*()\-__+.]){1,}).{8,}$/;
        //     if (!passwordPattern.test(value)) return 'Password does not conform to pattern';
        //     if (value.length < 8) return 'Password must be atleast 8 digits';
        // };

    };
    if (field === RegisterFormEnum.SUB_REGION && !value) return 'Sub-Region is required';
    return null;
};
