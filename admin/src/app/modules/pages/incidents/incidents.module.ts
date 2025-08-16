import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IncidentsRoutingModule } from '@pages/incidents/incidents-routing.module';
import { SharedModule } from '@shared/shared.module';
import { ProvinceComponent } from './province/province.component';
import { IncidentComponent } from './incident/incident.component';
import { DistrictCardModule } from '@shared/components/district-card/district-card.module';
import { ViewIncidentComponent } from './incident/view-incident/view-incident.component';
import { SubRegionComponent } from './sub-region/sub-region.component';
import { RegionComponent } from './region/region.component';
import { RegionCardModule } from '@shared/components/region-card/region-card.module';
import { ProvinceCardModule } from '@shared/components/province-card/province-card.module';


@NgModule({
    declarations: [
        ProvinceComponent,
        RegionComponent,
        IncidentComponent,
        ViewIncidentComponent,
        SubRegionComponent,
        RegionComponent,
    ],
    imports: [
        CommonModule,
        IncidentsRoutingModule,
        SharedModule,
        ProvinceCardModule,
        RegionCardModule,
    ],
})
export class IncidentsModule {}
