
import { RouterModule, Routes } from "@angular/router";
import { NgModule } from "@angular/core";
import { SubregionComponent } from "./subregion.component";

const routes: Routes = [
    {
    path: '',
    component: SubregionComponent,

    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class SubregionRoutingModule {}