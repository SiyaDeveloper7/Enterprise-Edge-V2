import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApprovedComponent } from './approved/approved.component';
import { PendingComponent } from './pending/pending.component';
import { Route, RouterModule } from '@angular/router';
import { SharedModule } from '@shared/shared.module';
import { NewEditMemberComponent } from './approved/new-edit-member/new-edit-member.component';
import { MatStepperModule } from '@angular/material/stepper';
import { PersonalDetailsComponent } from './approved/new-edit-member/personal-details/personal-details.component';
import { ContactDetailsComponent } from './approved/new-edit-member/contact-details/contact-details.component';
import { InviteMemberComponent } from './approved/invite-member/invite-member.component';
import { MatMomentDateModule, MomentDateAdapter } from '@angular/material-moment-adapter';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';

const routes: Route[] = [
  {
    path: 'approved',
    component: ApprovedComponent,
  },
  {
    path: 'pending',
    component: PendingComponent,
  }
]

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
  declarations: [ApprovedComponent, PendingComponent, NewEditMemberComponent, PersonalDetailsComponent, ContactDetailsComponent, InviteMemberComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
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
export class MembersModule { }
