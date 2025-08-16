import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VotingDistrictComponent } from './voting-district.component';

describe('VotingDistrictComponent', () => {
  let component: VotingDistrictComponent;
  let fixture: ComponentFixture<VotingDistrictComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VotingDistrictComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VotingDistrictComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
