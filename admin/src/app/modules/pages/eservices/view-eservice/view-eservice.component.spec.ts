import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewEserviceComponent } from './view-eservice.component';

describe('ViewEserviceComponent', () => {
    let component: ViewEserviceComponent;
    let fixture: ComponentFixture<ViewEserviceComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ViewEserviceComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(ViewEserviceComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
