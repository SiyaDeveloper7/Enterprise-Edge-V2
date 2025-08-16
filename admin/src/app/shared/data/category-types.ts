export interface IKeyValuePair {
    key: string;
    value: string;
    subCaCategories?: IKeyValuePair[];
}
export const categoryTypes: IKeyValuePair[] = [
    {
        key: 'healthCare',
        value: 'Health Cover',
        subCaCategories: [
            {
                key: 'primaryCare',
                value: 'Primary Care',
            },
            {
                key: 'accident&Emergency',
                value: 'Accident & Emergency',
            },
            {
                key: 'medicalScheme',
                value: 'Medical Scheme',
            },
            {
                key: 'medicalVoucher',
                value: 'Medical Voucher',
            },
            {
                key: 'gapCover',
                value: 'Gap Cover',
            },
            {
                key: 'newMedicalScheme',
                value: 'New Medical Scheme',
            },
        ],
    },
    {
        key: 'estateAndFuneralCover',
        value: 'Estate Planning & Funeral Cover',
        subCaCategories: [
            {
                key: 'funeralCare',
                value: 'Funeral Care',
            },
        ],
    },
    {
        key: 'retirement',
        value: 'Retirement Annuities & Wills',
    },
];
