import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MembershipApplicationRoutingModule } from './membership-application-routing.module';
import { MembershipApplicationComponent } from './membership-application.component';
import { MatMomentDateModule, MomentDateAdapter } from '@angular/material-moment-adapter';
import { SharedModule } from '@shared/shared.module';
import { MatStepperModule } from '@angular/material/stepper';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { PersonalDetailsComponent } from './personal-details/personal-details.component';
import { ContactDetailsComponent } from './contact-details/contact-details.component';
import { DeclarationComponent } from './declaration/declaration.component';
import { DonationOrPaymentComponent } from './donation-or-payment/donation-or-payment.component';
import { AmountComponent } from './amount/amount.component';

export const DateFormats = {
  parse: {
      dateInput: ['DD-MM-YYYY'],
  },
  display: {
      dateInput: 'DD-MM-YYYY',
      monthYearLabel: 'MMM YYYY',
      dateA11yLabel: 'LL',
      monthYearA11yLabel: 'MMMM YYYY',
  },
};


@NgModule({
  declarations: [
    MembershipApplicationComponent,
    PersonalDetailsComponent,
    ContactDetailsComponent,
    DeclarationComponent,
    DonationOrPaymentComponent,
    AmountComponent
  ],
  imports: [
    CommonModule,
    MembershipApplicationRoutingModule,
    SharedModule,
    MatStepperModule,
    MatMomentDateModule,
    MatDatepickerModule
  ],
  providers: [
    { provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE] },
    { provide: MAT_DATE_FORMATS, useValue: DateFormats },
]

})
export class MembershipApplicationModule { }
