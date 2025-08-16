import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewEditVotingDistrictComponent } from './new-edit-voting-district.component';

describe('NewEditVotingDistrictComponent', () => {
  let component: NewEditVotingDistrictComponent;
  let fixture: ComponentFixture<NewEditVotingDistrictComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewEditVotingDistrictComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewEditVotingDistrictComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
