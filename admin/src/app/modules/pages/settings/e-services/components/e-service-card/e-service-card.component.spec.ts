import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EServiceCardComponent } from './e-service-card.component';

describe('EServiceCardComponent', () => {
    let component: EServiceCardComponent;
    let fixture: ComponentFixture<EServiceCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [EServiceCardComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(EServiceCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
