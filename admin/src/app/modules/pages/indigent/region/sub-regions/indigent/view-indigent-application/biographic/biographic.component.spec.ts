import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BiographicComponent } from './biographic.component';

describe('BiographicComponent', () => {
    let component: BiographicComponent;
    let fixture: ComponentFixture<BiographicComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [BiographicComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(BiographicComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
