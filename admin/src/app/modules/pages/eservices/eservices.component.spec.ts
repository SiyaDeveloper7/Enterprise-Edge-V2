import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EservicesComponent } from './eservices.component';

describe('EservicesComponent', () => {
    let component: EservicesComponent;
    let fixture: ComponentFixture<EservicesComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [EservicesComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(EservicesComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
