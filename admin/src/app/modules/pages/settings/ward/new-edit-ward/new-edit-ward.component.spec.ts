import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewEditWardComponent } from './new-edit-ward.component';

describe('NewEditWardComponent', () => {
  let component: NewEditWardComponent;
  let fixture: ComponentFixture<NewEditWardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewEditWardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewEditWardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
