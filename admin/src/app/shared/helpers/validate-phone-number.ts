import { AbstractControl } from '@angular/forms';
import { isMobilePhone } from 'validator';

export function ValidatePhoneNumber(control: AbstractControl) {
    if (control.value && !isMobilePhone(control.value, 'en-ZA')) {
        return { invalid: true };
    }
    return null;
}
