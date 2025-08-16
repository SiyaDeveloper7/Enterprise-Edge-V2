import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { EserviceTypesComponent } from "./eservice-types.component";


const routes: Routes = [
    {
    path: '',
    component: EserviceTypesComponent,

    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class EserviceTypesRoutingModule { }
