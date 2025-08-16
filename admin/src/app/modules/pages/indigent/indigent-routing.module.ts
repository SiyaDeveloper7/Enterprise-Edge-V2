import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IndigentComponent } from '@pages/indigent/indigent.component';

const routes: Routes = [
    {
        path: '',
        component: IndigentComponent,
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    declarations: [],
})
export class IndigentRoutingModule {}
