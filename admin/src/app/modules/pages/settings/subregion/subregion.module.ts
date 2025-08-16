import { NgModule } from "@angular/core";
import { NewEditSubregionComponent } from "./new-edit-subregion/new-edit-subregion.component";
import { CommonModule } from "@angular/common";
import { SubregionRoutingModule } from "./subregion-routing.module";
import { SharedModule } from "@shared/shared.module";

@NgModule({
  declarations: [
    NewEditSubregionComponent,
  ],
  imports: [
    CommonModule,
    SubregionRoutingModule,
    SharedModule
  ]
})
export class SubregionModule { }