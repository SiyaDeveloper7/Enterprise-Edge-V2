import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ViewIndigentApplicationComponent } from './view-indigent-application.component';

// const routes: Routes = [{ path: '', component: ViewIndigentApplicationComponent }];

const routes: Routes = [
    {
        path: '',
        component: ViewIndigentApplicationComponent,
        children: [
            //   { path: '', redirectTo: 'biographics', pathMatch: 'full' },
            {
                path: 'biographics',
                loadChildren: () =>
                    import('./biographic/biographic.module').then((m) => m.BiographicModule),
            },
            {
                path: 'occupants',
                loadChildren: () =>
                    import('./house-hold-occupant/house-hold-occupant.module').then(
                        (m) => m.HouseHoldOccupantModule
                    ),
            },
            {
                path: 'documents',
                loadChildren: () =>
                    import('./supporting-documents/supporting-documents.module').then(
                        (m) => m.SupportingDocumentsModule
                    ),
            },
        ],
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class ViewIndigentApplicationRoutingModule {}
