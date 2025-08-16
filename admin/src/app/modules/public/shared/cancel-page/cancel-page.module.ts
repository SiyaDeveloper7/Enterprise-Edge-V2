import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CancelPageRoutingModule } from './cancel-page-routing.module';
import { CancelPageComponent } from './cancel-page.component';
import { SharedModule } from '@shared/shared.module';


@NgModule({
  declarations: [
    CancelPageComponent
  ],
  imports: [
    CommonModule,
    CancelPageRoutingModule,
    SharedModule
  ]
})
export class CancelPageModule { }
