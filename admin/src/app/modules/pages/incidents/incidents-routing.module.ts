import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProvinceComponent } from './province/province.component';

const routes: Routes = [
    {
        path: '',
        redirectTo: 'provinces',
        pathMatch: 'full',
    },
    {
        path: 'provinces',
        component: ProvinceComponent,
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    declarations: [],
})
export class IncidentsRoutingModule {}
