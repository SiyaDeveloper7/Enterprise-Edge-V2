import { NgModule } from "@angular/core";
import { NewEditRegionComponent } from "./new-edit-region/new-edit-region.component";
import { CommonModule } from "@angular/common";
import { SharedModule } from "@shared/shared.module";
import { RegionRoutingModule } from "./region-routing.module";

@NgModule({
  declarations: [
    NewEditRegionComponent,
  ],
  imports: [
    CommonModule,
    RegionRoutingModule,
    SharedModule
  ]
})
export class RegionModule { }