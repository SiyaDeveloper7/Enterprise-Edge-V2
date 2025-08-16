import { PipeTransform, Pipe } from '@angular/core';
@Pipe({
    name: 'displayEnums',
})
export class DisplayEnumKeysPipe implements PipeTransform {
    transform(value: any, ...args: any[]) {
        return value ? value.toString().replace(/[_-]/g, ' ') : value;
    }
}
