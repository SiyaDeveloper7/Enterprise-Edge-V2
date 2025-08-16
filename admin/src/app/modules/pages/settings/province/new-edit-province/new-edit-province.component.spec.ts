import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewEditProvinceComponent } from './new-edit-province.component';

describe('NewEditProvinceComponent', () => {
  let component: NewEditProvinceComponent;
  let fixture: ComponentFixture<NewEditProvinceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewEditProvinceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewEditProvinceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
