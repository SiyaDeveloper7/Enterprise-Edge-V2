import { SharedModule } from "@shared/shared.module";
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { NewEditWardComponent } from "./new-edit-ward/new-edit-ward.component";
import { wardRoutingModule } from "./waed-routing.module";

@NgModule({
  declarations: [
    NewEditWardComponent,
  ],
  imports: [
    CommonModule,
    wardRoutingModule,
    SharedModule
  ]
})
export class wardModule { }