import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DonationOrPaymentComponent } from './donation-or-payment.component';

describe('DonationOrPaymentComponent', () => {
  let component: DonationOrPaymentComponent;
  let fixture: ComponentFixture<DonationOrPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DonationOrPaymentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DonationOrPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
