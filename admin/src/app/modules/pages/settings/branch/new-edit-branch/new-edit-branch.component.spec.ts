import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewEditGradeComponent } from './new-edit-grade.component';

describe('NewEditGradeComponent', () => {
  let component: NewEditGradeComponent;
  let fixture: ComponentFixture<NewEditGradeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewEditGradeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewEditGradeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
