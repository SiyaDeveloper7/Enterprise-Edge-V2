import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ViewEserviceComponent } from './view-eservice.component';
import { ViewEserviceRoutingModule } from '@pages/eservices/view-eservice/view-eservice-routing.module';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { SharedModule } from '@shared/shared.module';
import { RegionModule } from '@pages/indigent/region/region.module';
import { SubRegionsComponent } from './sub-regions/sub-regions.component';

@NgModule({
    declarations: [ViewEserviceComponent],
    imports: [
        CommonModule,
        ViewEserviceRoutingModule,
        MatButtonModule,
        MatIconModule,
        SharedModule,
        RegionModule,
    ],
})
export class ViewEserviceModule {}
