import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HouseHoldOccupantRoutingModule } from './house-hold-occupant-routing.module';
import { HouseHoldOccupantComponent } from './house-hold-occupant.component';
import { SharedModule } from '@shared/shared.module';
import { UiModule } from '@shared/ui.module';

@NgModule({
    declarations: [HouseHoldOccupantComponent],
    imports: [CommonModule, HouseHoldOccupantRoutingModule, SharedModule, UiModule],
})
export class HouseHoldOccupantModule {}
