import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PieChartMembersGenderComponent } from './pie-chart-members-gender.component';

describe('PieChartMembersGenderComponent', () => {
  let component: PieChartMembersGenderComponent;
  let fixture: ComponentFixture<PieChartMembersGenderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PieChartMembersGenderComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PieChartMembersGenderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
