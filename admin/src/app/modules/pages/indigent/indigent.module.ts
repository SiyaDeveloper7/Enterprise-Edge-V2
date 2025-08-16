import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndigentComponent } from './indigent.component';
import { IndigentRoutingModule } from '@pages/indigent/indigent-routing.module';
import { UiModule } from '@shared/ui.module';
import { SharedModule } from '@shared/shared.module';
import { ProvinceCardComponent } from './components/province-card/province-card.component';
import { RegionComponent } from './region/region.component';

@NgModule({
    declarations: [IndigentComponent, ProvinceCardComponent],
    imports: [CommonModule, IndigentRoutingModule, UiModule, SharedModule],
    exports: [ProvinceCardComponent],
})
export class IndigentModule {}
