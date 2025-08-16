export class UserGeographicsFormDto {
    addressLine1: { value: string, error: string | null } = { value: '', error: null };
    addressLine2: { value: string } = { value: '' };
    city: { value: string, error: string | null } = { value: '', error: null };
    province: { value: string, error: string | null } = { value: '', error: null };
    postalCode: { value: string, error: string | null } = { value: '', error: null };
};