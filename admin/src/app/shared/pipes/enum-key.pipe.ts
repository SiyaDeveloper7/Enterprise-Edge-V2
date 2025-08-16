import { TitleCasePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'enumKey',
})
export class EnumKeyPipe implements PipeTransform {
    constructor(private titleCasePipe: TitleCasePipe) {}
    transform(value: any, enumValue: any): any {
        if (value == 0 || value == '0') {
            const key = Object.keys(enumValue)[Object.values(enumValue).indexOf(value)];
            return this.titleCasePipe.transform(key);
        }

        if (!!value && enumValue) {
            const key = Object.keys(enumValue)[Object.values(enumValue).indexOf(value)];
            return this.titleCasePipe.transform(key);
        }
        return value;
    }
}
