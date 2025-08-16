import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HouseHoldOccupantComponent } from './house-hold-occupant.component';

describe('HouseHoldOccupantComponent', () => {
    let component: HouseHoldOccupantComponent;
    let fixture: ComponentFixture<HouseHoldOccupantComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [HouseHoldOccupantComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(HouseHoldOccupantComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
