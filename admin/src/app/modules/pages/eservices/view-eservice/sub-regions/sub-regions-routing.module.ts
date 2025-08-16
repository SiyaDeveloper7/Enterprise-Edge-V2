import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SubRegionsComponent } from './sub-regions.component';

const routes: Routes = [
    {
        path: '',
        component: SubRegionsComponent,
    },
    {
        path: ':subregionId/applications',
        loadChildren: () =>
            import('./applications/applications.module').then((m) => m.ApplicationsModule),
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
})
export class SubRegionsRoutingModule { }
