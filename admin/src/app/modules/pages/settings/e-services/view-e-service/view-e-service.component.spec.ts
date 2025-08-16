import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewEServiceComponent } from './view-e-service.component';

describe('ViewEServiceComponent', () => {
  let component: ViewEServiceComponent;
  let fixture: ComponentFixture<ViewEServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewEServiceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewEServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
