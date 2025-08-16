
import { RouterModule, Routes } from "@angular/router";
import { NgModule } from "@angular/core";
import { VotingDistrictComponent } from "./voting-district.component";

const routes: Routes = [
    {
    path: '',
    component: VotingDistrictComponent  ,

    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class VotingDistrictRoutingModule {}