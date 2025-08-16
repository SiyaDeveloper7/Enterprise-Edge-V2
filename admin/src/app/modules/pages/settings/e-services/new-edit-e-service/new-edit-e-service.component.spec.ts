import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewEditEServiceComponent } from './new-edit-e-service.component';

describe('NewEditEServiceComponent', () => {
    let component: NewEditEServiceComponent;
    let fixture: ComponentFixture<NewEditEServiceComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [NewEditEServiceComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(NewEditEServiceComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
