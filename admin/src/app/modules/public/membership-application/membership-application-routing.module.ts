import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MembershipApplicationComponent } from './membership-application.component';

const routes: Routes = [{ path: '', component: MembershipApplicationComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MembershipApplicationRoutingModule { }
