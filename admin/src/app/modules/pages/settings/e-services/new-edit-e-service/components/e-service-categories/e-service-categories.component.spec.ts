import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EServiceCategoriesComponent } from './e-service-categories.component';

describe('EServiceCategoriesComponent', () => {
    let component: EServiceCategoriesComponent;
    let fixture: ComponentFixture<EServiceCategoriesComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [EServiceCategoriesComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(EServiceCategoriesComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
