import { BenefitConditionChildDto } from './benefit-condition-child.dto';
import { BenefitConditionType } from './benefit-condition-type.enum';

export class BenefitConditionDto extends BenefitConditionChildDto {
    type: BenefitConditionType;
    noOfChildItems: number;
    childItems: BenefitConditionDto[];
}
