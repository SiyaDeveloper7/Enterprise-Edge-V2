import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndigentComponent } from './indigent.component';

describe('IndigentComponent', () => {
    let component: IndigentComponent;
    let fixture: ComponentFixture<IndigentComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [IndigentComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(IndigentComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
