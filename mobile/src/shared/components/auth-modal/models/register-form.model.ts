import { CreateUserDto } from "../../../../app/core/openapi";

export interface RegisterFormModel {
    firstName: { value: string, error: string | null },
    lastName: { value: string, error: string | null },
    phoneNumber: { value: string, error: string | null },
    emailAddress: { value: string, error: string | null },
    provinceId: { value: string, error: string | null },
    subregionId: { value: string, error: string | null },
    password: { value: string, error: string | null },
};

export const initializeRegisterForm = (): RegisterFormModel => {
    return {
        firstName: { value: '', error: null },
        lastName: { value: '', error: null },
        phoneNumber: { value: '', error: null },
        emailAddress: { value: '', error: null },
        provinceId: { value: '', error: null },
        subregionId: { value: '', error: null },
        password: { value: '', error: null },
    };
};

export const mapCreateUser = (user: RegisterFormModel): CreateUserDto => {
    const mappedUser: CreateUserDto = {
        firstName: user.firstName.value,
        lastName: user.lastName.value,
        phoneNumber: user.phoneNumber.value,
        emailAddress: user.emailAddress.value,
        subregionId: user.subregionId.value,
        password: user.password.value
    };
    return mappedUser;
};