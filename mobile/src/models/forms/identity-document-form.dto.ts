export class IdentityDocumentFormDto {
    firstName: { value: string, error: string | null } = { value: '', error: null };
    lastName: { value: string, error: string | null } = { value: '', error: null };
};