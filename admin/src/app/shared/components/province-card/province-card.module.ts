import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProvinceCardComponent } from './province-card.component';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { FuseCardModule } from '@fuse/components/card';

@NgModule({
    declarations: [ProvinceCardComponent],
    imports: [CommonModule, MatIconModule, MatButtonModule, MatDividerModule, FuseCardModule],
    exports: [ProvinceCardComponent],
})
export class ProvinceCardModule {}
