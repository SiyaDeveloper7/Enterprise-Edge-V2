import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewEditProvinceComponent } from './new-edit-province/new-edit-province.component';
import { SharedModule } from '@shared/shared.module';
import { ProvinceRoutingModule } from './province-routing.module';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatTableModule } from '@angular/material/table';


@NgModule({
  declarations: [
    NewEditProvinceComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatMenuModule,
    MatTableModule,
    MatButtonModule,
    CommonModule,
    ProvinceRoutingModule,
    SharedModule
  ]
})
export class ProvinceModule { }
