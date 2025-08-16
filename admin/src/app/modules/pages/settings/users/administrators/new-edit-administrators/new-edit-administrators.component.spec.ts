import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewEditAdministratorsComponent } from './new-edit-administrators.component';

describe('NewEditAdministratorsComponent', () => {
  let component: NewEditAdministratorsComponent;
  let fixture: ComponentFixture<NewEditAdministratorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewEditAdministratorsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewEditAdministratorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
