import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegionCardComponent } from './region-card.component';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { FuseCardModule } from '@fuse/components/card';



@NgModule({
  declarations: [RegionCardComponent],
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    MatDividerModule,
    FuseCardModule,
    MatMenuModule,
  ],
  exports: [RegionCardComponent],

})
export class RegionCardModule { }
