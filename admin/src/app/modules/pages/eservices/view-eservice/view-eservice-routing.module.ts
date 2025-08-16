import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ViewEserviceComponent } from '@pages/eservices/view-eservice/view-eservice.component';

const routes: Routes = [
    {
        path: '',
        component: ViewEserviceComponent,
    },
    {
        path: ':regionId/subregions',
        loadChildren: () =>
            import('./sub-regions/sub-regions.module').then((m) => m.SubRegionsModule),
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
})
export class ViewEserviceRoutingModule {}
