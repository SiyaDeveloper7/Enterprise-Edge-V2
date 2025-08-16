import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubRegionsComponent } from './sub-regions/sub-regions.component';
import { RegionCardComponent } from './components/region-card/region-card.component';
import { RegionRoutingModule } from './region-routing.module';
import { UiModule } from '@shared/ui.module';
import { SharedModule } from '@shared/shared.module';
import { RegionComponent } from './region.component';



@NgModule({
  declarations: [
    RegionComponent,
    RegionCardComponent
  ],
  imports: [
    CommonModule,
    RegionRoutingModule, UiModule, SharedModule
  ],
  exports: [RegionCardComponent],
})
export class RegionModule { }
