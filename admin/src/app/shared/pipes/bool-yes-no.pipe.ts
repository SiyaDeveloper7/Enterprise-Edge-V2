import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'boolYesNo',
})
export class BoolYesNoPipe implements PipeTransform {
    transform(value: any, args?: any): any {
        return typeof value === 'boolean' && value ? 'Yes' : 'No';
    }
}
