import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubRegionsComponent } from './sub-regions.component';
import { SharedModule } from '@shared/shared.module';
import { SubRegionsRoutingModule } from './sub-regions-routing.module';
import { SubRegionModule } from '@pages/indigent/region/sub-regions/sub-regions.module';

@NgModule({
  declarations: [SubRegionsComponent],
  imports: [
    CommonModule,
    SubRegionsRoutingModule, SharedModule, SubRegionModule
  ]
})
export class SubRegionsModule { }
