import { NgModule } from '@angular/core';
import { LayoutComponent } from 'app/layout/layout.component';
import { SettingsModule } from 'app/layout/common/settings/settings.module';
import { SharedModule } from 'app/shared/shared.module';
import { ClassicLayoutModule } from './layouts/classic.module';

const layoutModules = [
    // Vertical navigation
    ClassicLayoutModule,
];

@NgModule({
    declarations: [LayoutComponent],
    imports: [SharedModule, SettingsModule, ...layoutModules],
    exports: [LayoutComponent, ...layoutModules],
})
export class LayoutModule {}
