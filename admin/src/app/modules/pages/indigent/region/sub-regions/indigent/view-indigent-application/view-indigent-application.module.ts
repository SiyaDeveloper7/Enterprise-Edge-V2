import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ViewIndigentApplicationRoutingModule } from './view-indigent-application-routing.module';
import { ViewIndigentApplicationComponent } from './view-indigent-application.component';
import { UiModule } from '@shared/ui.module';
import { SharedModule } from '@shared/shared.module';

@NgModule({
    declarations: [ViewIndigentApplicationComponent],
    imports: [CommonModule, ViewIndigentApplicationRoutingModule, UiModule, SharedModule],
})
export class ViewIndigentApplicationModule {}
