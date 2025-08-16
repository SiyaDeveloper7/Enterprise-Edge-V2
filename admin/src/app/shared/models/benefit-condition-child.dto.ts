import { BenefitConditionDataType } from './benefit-condition-data-type.enum';

export class BenefitConditionChildDto {
    name: string;
    value!: string | boolean | number;
    dataOrValueType?: BenefitConditionDataType;
    options?: string[] | any[];
    props?: NumberInputProps; //Used for number inputs that have bounds, in terms of the min and max number accepted
    label?: string;
}

interface NumberInputProps {
    min: number | 0;
    max: number;
}
