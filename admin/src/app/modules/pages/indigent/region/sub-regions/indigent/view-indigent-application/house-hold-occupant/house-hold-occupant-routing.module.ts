import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HouseHoldOccupantComponent } from './house-hold-occupant.component';

const routes: Routes = [{ path: '', component: HouseHoldOccupantComponent }];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class HouseHoldOccupantRoutingModule {}
