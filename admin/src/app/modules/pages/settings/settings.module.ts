import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SettingsComponent } from './settings.component';
import { SettingsRoutingModule } from '@pages/settings/settings-routing.module';
import { UiModule } from '@shared/ui.module';
import { BranchComponent } from './branch/branch.component';
import { SharedModule } from '@shared/shared.module';
import { ProvinceComponent } from './province/province.component';
import { RegionComponent } from './region/region.component';
import { SubregionComponent } from './subregion/subregion.component';
import { WardComponent } from './ward/ward.component';
import { VotingDistrictComponent } from './voting-district/voting-district.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatTableModule } from '@angular/material/table';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { EserviceTypesComponent } from './eservice-types/eservice-types.component';

@NgModule({
  declarations: [
    SettingsComponent,
    BranchComponent,
    ProvinceComponent,
    RegionComponent,
    SubregionComponent,
    VotingDistrictComponent,
    WardComponent,
    EserviceTypesComponent,
  ],
  imports: [
    CommonModule,
    SettingsRoutingModule,
    FormsModule,
    UiModule,
    SharedModule,
    CommonModule,
    FormsModule, 
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatMenuModule,
    MatTableModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatButtonModule,
    ReactiveFormsModule
  ],
})
export class SettingsModule {}
