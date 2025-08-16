import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BiographicRoutingModule } from './biographic-routing.module';
import { BiographicComponent } from './biographic.component';
import { UiModule } from '@shared/ui.module';
import { SharedModule } from '@shared/shared.module';

@NgModule({
    declarations: [BiographicComponent],
    imports: [CommonModule, BiographicRoutingModule, UiModule, SharedModule],
})
export class BiographicModule {}
