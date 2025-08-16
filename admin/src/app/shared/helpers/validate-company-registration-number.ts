import { AbstractControl } from '@angular/forms';

export function ValidateCompanyRegistrationNumber(control: AbstractControl) {
    if (control.value.toString().length === 14) {
        if (control.value) {
            const value = control.value.toString();
            //positive 4 digit number regex
            let regex = /^[12][0-9]{3}$/;
            //only numbers regex
            let regex2 = new RegExp('^[0-9]+$');

            //validating the format YYYY/NNNNNN/NN where [Y,N] -> subset of [0,9]
            const part1: boolean = regex.test(value.slice(0, 4));
            const part2: boolean =
                value.slice(5, 11).length === 6 && regex2.test(value.slice(5, 11));
            const part3: boolean =
                value.slice(12, 14).length === 2 && regex2.test(value.slice(12, 14));
            const forwardSlash: boolean = value[4] === '/' && value[11] === '/';

            if (![part1, part2, part3, forwardSlash].includes(false)) {
                return null;
            }
            return { invalid: true };
        }
    }
    return { invalid: true };
}
