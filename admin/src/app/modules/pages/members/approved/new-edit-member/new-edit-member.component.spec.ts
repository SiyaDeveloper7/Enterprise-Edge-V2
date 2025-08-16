import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewEditMemberComponent } from './new-edit-member.component';

describe('NewEditMemberComponent', () => {
  let component: NewEditMemberComponent;
  let fixture: ComponentFixture<NewEditMemberComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewEditMemberComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewEditMemberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
