import { NgModule } from '@angular/core';
import { Route, RouterModule } from '@angular/router';
import { ApplicationsComponent } from './applications.component';

const routes: Route[] = [
    {
        path: '',
        component: ApplicationsComponent,
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
})
export class ApplicationsRoutingModule {}
