import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubRegionCardComponent } from './components/sub-region-card/sub-region-card.component';
import { SubRegionsComponent } from './sub-regions.component';
import { SubRegionsRoutingModule } from './sub-regions-routing.module';
import { UiModule } from '@shared/ui.module';
import { SharedModule } from '@shared/shared.module';



@NgModule({
  declarations: [
    SubRegionsComponent,
    SubRegionCardComponent
  ],
  imports: [
    CommonModule,
    SubRegionsRoutingModule, UiModule, SharedModule
  ],
  exports: [SubRegionCardComponent],
})
export class SubRegionModule { }
