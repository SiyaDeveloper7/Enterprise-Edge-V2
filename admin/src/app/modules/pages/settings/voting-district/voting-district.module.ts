import { SharedModule } from "@shared/shared.module";
import { VotingDistrictRoutingModule } from "./voting-district-routing.module";
import { CommonModule } from "@angular/common";
import { NewEditVotingDistrictComponent } from "./new-edit-voting-district/new-edit-voting-district.component";
import { NgModule } from "@angular/core";

@NgModule({
  declarations: [
    NewEditVotingDistrictComponent,
  ],
  imports: [
    CommonModule,
    VotingDistrictRoutingModule,
    SharedModule
  ]
})
export class VotingDistrictModule { }