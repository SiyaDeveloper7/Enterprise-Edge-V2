import { AbstractControl } from '@angular/forms';
import { isEmail } from 'validator';

export function ValidateEmail(control: AbstractControl) {
    if (control.value && !isEmail(control.value)) {
        return { invalid: true };
    }
    return null;
}
