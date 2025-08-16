import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DistrictCardComponent } from './district-card.component';
import { MatMenuModule } from '@angular/material/menu';

describe('DistrictCardComponent', () => {
    let component: DistrictCardComponent;
    let fixture: ComponentFixture<DistrictCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [DistrictCardComponent],
            imports: [MatMenuModule],
        }).compileComponents();

        fixture = TestBed.createComponent(DistrictCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
