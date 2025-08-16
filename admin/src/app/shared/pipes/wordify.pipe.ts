import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'wordify',
})
export class WordifyPipe implements PipeTransform {
    transform(value: string, ...args: any[]): string {
        if (value) {
            const hasLowerCase = (s) => s.toUpperCase() != s;
            if (
                !value.includes('%') &&
                value != 'pmbOnly' &&
                value != 'nonPMB' &&
                value != 'pmb' &&
                hasLowerCase(value)
            ) {
                const str = value.charAt(0).toUpperCase() + value.slice(1); // Capitalize the first letter
                return str.replace(/([0-9A-Z])/g, ' $&'); // Add space between camel casing
            } else if (value === 'pmbOnly' || value === 'pmb' || value === 'nonPMB') {
                if (value === 'nonPMB') {
                    return 'Non PMB';
                }
                if (value === 'pmbOnly') {
                    return 'PMB Only';
                } else {
                    return 'PMB';
                }
            }
        }
        return value;
    }
}
