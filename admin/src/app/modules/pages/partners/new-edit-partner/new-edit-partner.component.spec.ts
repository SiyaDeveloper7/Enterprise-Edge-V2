import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewEditPartnerComponent } from './new-edit-partner.component';

describe('NewEditPartnerComponent', () => {
  let component: NewEditPartnerComponent;
  let fixture: ComponentFixture<NewEditPartnerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewEditPartnerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewEditPartnerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
