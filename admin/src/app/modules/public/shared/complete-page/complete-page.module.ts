import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CompletePageRoutingModule } from './complete-page-routing.module';
import { CompletePageComponent } from './complete-page.component';
import { SharedModule } from '@shared/shared.module';


@NgModule({
  declarations: [
    CompletePageComponent
  ],
  imports: [
    CommonModule,
    CompletePageRoutingModule,
    SharedModule
  ]
})
export class CompletePageModule { }
