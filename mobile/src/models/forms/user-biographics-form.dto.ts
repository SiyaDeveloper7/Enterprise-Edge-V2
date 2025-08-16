export class UserBiographicsFormDto {
    firstName: { value: string, error: string | null } = { value: '', error: null };
    lastName: { value: string, error: string | null } = { value: '', error: null };
    idNumber: { value: string, error: string | null } = { value: '', error: null };
    contactNumber: { value: string, error: string | null } = { value: '', error: null };
    emailAddress: { value: string, error: string | null } = { value: '', error: null };
};