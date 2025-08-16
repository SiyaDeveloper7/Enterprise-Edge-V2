import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { DashboardResolver } from './dashboard.resolver';

const routes: Routes = [
    {
        path: '',
        component: DashboardComponent,
        resolve: {
            data: DashboardResolver,
        },
    },
];
@NgModule({
    imports: [CommonModule, RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class DashboardRoutingModule {}
