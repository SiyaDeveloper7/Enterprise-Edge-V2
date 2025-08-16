import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EserviceTypesRoutingModule } from './eservice-types-routing.module';
import { SharedModule } from '@shared/shared.module';
import { NewEditEserviceTypeComponent } from './new-edit-eservice-type/new-edit-eservice-type.component';



@NgModule({
  declarations: [
    NewEditEserviceTypeComponent
  ],
  imports: [
    CommonModule,
    EserviceTypesRoutingModule,
    SharedModule
  ]
})
export class EserviceTypesModule { }
