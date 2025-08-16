import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EserviceTypesComponent } from './eservice-types.component';

describe('EserviceTypesComponent', () => {
  let component: EserviceTypesComponent;
  let fixture: ComponentFixture<EserviceTypesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EserviceTypesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EserviceTypesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
