import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubRegionCardComponent } from './sub-region-card.component';

describe('SubRegionCardComponent', () => {
  let component: SubRegionCardComponent;
  let fixture: ComponentFixture<SubRegionCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SubRegionCardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubRegionCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
