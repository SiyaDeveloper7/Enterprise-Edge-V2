export interface IKeyNamePairExtended {
    key: string;
    name: string;
    value?: number;
    condition?: string;
    type?: string;
    options?: IKeyNamePairExtended[];
}
export const premiumTypesMap = new Map<string, IKeyNamePairExtended[]>([
    [
        'totalCost',

        [
            {
                key: 'principal',
                name: 'Main/Principal',
                value: null,
            },
            {
                key: 'adult',
                name: 'Adult (+/=> 18 yrs)',
                value: null,
            },
            {
                key: 'child',
                name: 'Child (-/< 18 yrs)',
                value: null,
            },
            {
                key: 'oldAge',
                name: 'Old Age (+/=> 56 yrs)',
                value: null,
            },
        ],
    ],
    [
        'Savings',
        [
            {
                key: 'principal',
                name: 'Main/Principal',
                value: null,
            },
            {
                key: 'adult',
                name: 'Adult (+/=> 18 yrs)',
                value: null,
            },
            {
                key: 'child',
                name: 'Child (-/< 18 yrs)',
                value: null,
            },
            {
                key: 'oldAge',
                name: 'Old Age (+/=> 56 yrs)',
                value: null,
            },
        ],
    ],
]);
