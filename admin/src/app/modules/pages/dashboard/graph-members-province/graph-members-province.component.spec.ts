import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GraphMembersProvinceComponent } from './graph-members-province.component';

describe('GraphMembersProvinceComponent', () => {
  let component: GraphMembersProvinceComponent;
  let fixture: ComponentFixture<GraphMembersProvinceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GraphMembersProvinceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GraphMembersProvinceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
