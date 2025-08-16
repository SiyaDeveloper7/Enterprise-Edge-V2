import { SettingsComponent } from '@pages/settings/settings.component';
import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { ViewEServiceComponent } from './e-services/view-e-service/view-e-service.component';

const routes: Routes = [
    {
        path: '',
        component: SettingsComponent,
        children: [
            { path: '', redirectTo: 'users', pathMatch: 'full' },
            {
                path: 'users',
                loadChildren: () => import('./users/users.module').then((m) => m.UsersModule),
            },
            {
                path: 'branches',
                loadChildren: () => import('./branch/branch.module').then((m) => m.BranchModule),
            },
            {
                path: 'voting-district',
                loadChildren: () => import('./voting-district/voting-district.module').then((m) => m.VotingDistrictModule),
            },
            {
                path: 'ward',
                loadChildren: () => import('./ward/ward.module').then((m) => m.wardModule),
            },
            {
                path: 'subregion',
                loadChildren: () => import('./subregion/subregion.module').then((m) => m.SubregionModule),
            },
            {
                path: 'region',
                loadChildren: () => import('./region/region.module').then((m) => m.RegionModule),
            },
            {
                path: 'province',
                loadChildren: () => import('./province/province.module').then((m) => m.ProvinceModule),
            },
            {
                path: 'e-services',
                loadChildren: () =>
                    import('./e-services/e-services.module').then((m) => m.EServicesModule),
            },
               {
                path: 'eservice-types',
                loadChildren: () =>
                    import('./eservice-types/eservice-types.module').then((m) => m.EserviceTypesModule),
            },
            {
                path: 'e-services/:id',
                component: ViewEServiceComponent
            }
        ],
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class SettingsRoutingModule {}
