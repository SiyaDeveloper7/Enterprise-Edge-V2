import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DistrictCardComponent } from './district-card.component';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { FuseCardModule } from '@fuse/components/card';
import { MatMenuModule } from '@angular/material/menu';

@NgModule({
    declarations: [DistrictCardComponent],
    imports: [
        CommonModule,
        MatIconModule,
        MatButtonModule,
        MatDividerModule,
        FuseCardModule,
        MatMenuModule,
    ],
    exports: [DistrictCardComponent],
})
export class DistrictCardModule {}
