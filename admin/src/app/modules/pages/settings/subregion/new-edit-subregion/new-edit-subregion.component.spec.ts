import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewEditSubregionComponent } from './new-edit-subregion.component';

describe('NewEditSubregionComponent', () => {
  let component: NewEditSubregionComponent;
  let fixture: ComponentFixture<NewEditSubregionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewEditSubregionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewEditSubregionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
