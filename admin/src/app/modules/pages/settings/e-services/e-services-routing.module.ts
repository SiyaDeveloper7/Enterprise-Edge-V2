import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EServicesComponent } from '@pages/settings/e-services/e-services.component';
import { ViewEServiceComponent } from './view-e-service/view-e-service.component';

const routes: Routes = [
    {
        path: '',
        component: EServicesComponent,
    },
    {
        path: 'view/:id',
        component: ViewEServiceComponent,
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
})
export class EServicesRoutingModule { }
