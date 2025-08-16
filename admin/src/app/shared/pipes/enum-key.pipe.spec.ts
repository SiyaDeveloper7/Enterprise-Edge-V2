/* tslint:disable:no-unused-variable */

import { TitleCasePipe } from '@angular/common';
import { TestBed, async } from '@angular/core/testing';
import { EnumKeyPipe } from './enum-key.pipe';

describe('Pipe: EnumKeye', () => {
    it('create an instance', () => {
        let pipe = new EnumKeyPipe(new TitleCasePipe());
        expect(pipe).toBeTruthy();
    });
});
