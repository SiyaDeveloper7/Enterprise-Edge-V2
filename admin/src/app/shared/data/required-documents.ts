import { RequiredDocumentType } from '@shared/models/required-document-type.enum';
export interface RequiredDocumentDto {
    name: string;
    type: RequiredDocumentType;
    required?: boolean;
    url?: string;
}
export const requiredDocuments = new Map<string, RequiredDocumentDto[]>([
    [
        'mainMember',
        [
            {
                name: 'ID Copy or Passport Copy',
                type: RequiredDocumentType.SUPPORTING_DOCUMENT,
                required: true,
            },
            {
                name: 'Previous Medical Aid Membership',
                type: RequiredDocumentType.SUPPORTING_DOCUMENT,
            },
            {
                name: 'Application Form',
                type: RequiredDocumentType.PRODUCT_FORM,
                required: true,
            },
        ],
    ],
    [
        '18Years',
        [
            {
                name: 'Birth Certificate Copy',
                type: RequiredDocumentType.DEPENDENT_DOCUMENT,
                required: true,
            },
            {
                name: 'Previous Medical Aid Membership',
                type: RequiredDocumentType.DEPENDENT_DOCUMENT,
            },
        ],
    ],
    [
        '21to25Years',
        [
            {
                name: 'ID Copy',
                type: RequiredDocumentType.DEPENDENT_DOCUMENT,
                required: true,
            },
            {
                name: 'Proof Of Registration(If currently studying)',
                type: RequiredDocumentType.DEPENDENT_DOCUMENT,
                required: true,
            },
            {
                name: 'Previous Medical Aid Membership',
                type: RequiredDocumentType.DEPENDENT_DOCUMENT,
            },
        ],
    ],
    [
        '56Years',
        [
            {
                name: 'ID Copy',
                type: RequiredDocumentType.DEPENDENT_DOCUMENT,
                required: true,
            },
            {
                name: 'Previous Medical Aid Membership',
                type: RequiredDocumentType.DEPENDENT_DOCUMENT,
            },
        ],
    ],
]);
