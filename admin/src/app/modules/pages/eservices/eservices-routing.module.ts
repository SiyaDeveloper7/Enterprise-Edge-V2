import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EservicesComponent } from '@pages/eservices/eservices.component';

const routes: Routes = [
    {
        path: '',
        component: EservicesComponent,
    },
    {
        path: ':provinceId/regions',
        loadChildren: () =>
            import('./view-eservice/view-eservice.module').then((m) => m.ViewEserviceModule),
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    declarations: [],
})
export class EservicesRoutingModule {}
