import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartMembersMunicipalityComponent } from './chart-members-municipality.component';

describe('ChartMembersMunicipalityComponent', () => {
  let component: ChartMembersMunicipalityComponent;
  let fixture: ComponentFixture<ChartMembersMunicipalityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChartMembersMunicipalityComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChartMembersMunicipalityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
