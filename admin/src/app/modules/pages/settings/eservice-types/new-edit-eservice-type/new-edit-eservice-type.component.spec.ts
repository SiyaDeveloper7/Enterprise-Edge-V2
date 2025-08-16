import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewEditEserviceTypeComponent } from './new-edit-eservice-type.component';

describe('NewEditEserviceTypeComponent', () => {
  let component: NewEditEserviceTypeComponent;
  let fixture: ComponentFixture<NewEditEserviceTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewEditEserviceTypeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewEditEserviceTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
