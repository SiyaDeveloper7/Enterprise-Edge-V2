import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { IndigentRoutingModule } from './indigent-routing.module';
import { UiModule } from '@shared/ui.module';
import { SharedModule } from '@shared/shared.module';
import { IndigentComponent } from './indigent.component';

@NgModule({
    declarations: [IndigentComponent],
    imports: [CommonModule, IndigentRoutingModule, UiModule, SharedModule],
})
export class IndigentModule {}
