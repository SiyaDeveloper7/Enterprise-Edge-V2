import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewIndigentApplicationComponent } from './view-indigent-application.component';

describe('ViewIndigentApplicationComponent', () => {
    let component: ViewIndigentApplicationComponent;
    let fixture: ComponentFixture<ViewIndigentApplicationComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ViewIndigentApplicationComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(ViewIndigentApplicationComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
