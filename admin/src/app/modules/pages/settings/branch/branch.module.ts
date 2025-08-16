import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BranchRoutingModule } from './branch-routing.module';
import { NewEditBranchComponent } from './new-edit-branch/new-edit-branch.component';
import { SharedModule } from '@shared/shared.module';


@NgModule({
  declarations: [
    NewEditBranchComponent,
  ],
  imports: [
    CommonModule,
    BranchRoutingModule,
    SharedModule
  ]
})
export class BranchModule { }
