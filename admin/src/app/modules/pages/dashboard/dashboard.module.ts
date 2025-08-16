import { NgModule } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { DashboardComponent } from 'app/modules/pages/dashboard/dashboard.component';
import { SharedModule } from 'app/shared/shared.module';
import { NgApexchartsModule } from 'ng-apexcharts';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { GraphMembersProvinceComponent } from './graph-members-province/graph-members-province.component';
import { PieChartMembersGenderComponent } from './pie-chart-members-gender/pie-chart-members-gender.component';
import { ChartMembersMunicipalityComponent } from './chart-members-municipality/chart-members-municipality.component';

@NgModule({
    declarations: [DashboardComponent, GraphMembersProvinceComponent, PieChartMembersGenderComponent, ChartMembersMunicipalityComponent],
    imports: [
        DashboardRoutingModule,
        MatButtonModule,
        MatDividerModule,
        MatIconModule,
        MatMenuModule,
        MatProgressBarModule,
        MatSortModule,
        MatTableModule,
        SharedModule,
        NgApexchartsModule,
    ],
})
export class DashboardModule {}
