import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PendingComponent } from './members/pending/pending.component';
import { IncidentComponent } from './incidents/incident/incident.component';
import { ViewIncidentComponent } from './incidents/incident/view-incident/view-incident.component';
import { RegionComponent } from './incidents/region/region.component';
import { SubRegionComponent } from './incidents/sub-region/sub-region.component';

const routes: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        loadChildren: () => import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
    },
    {
        path: 'eservices',
        loadChildren: () => import('./eservices/eservices.module').then((m) => m.EservicesModule),
    },
    {
        path: 'eservices/:provinceId/regions/:regionId/subregions',
        loadChildren: () =>
            import('./eservices/view-eservice/sub-regions/sub-regions.module')
                .then((m) => m.SubRegionsModule),
    },
    {
        path: 'incidents',
        loadChildren: () => import('./incidents/incidents.module').then((m) => m.IncidentsModule),
    },
    {
        path: 'settings',
        loadChildren: () => import('./settings/settings.module').then((m) => m.SettingsModule),
    },
    {
        path: 'members',
        loadChildren: () => import('./members/members.module').then((m) => m.MembersModule),
    },
    {
        path: 'partners',
        loadChildren: () =>
            import('./partners/partners.module').then((m) => m.PartnersModule),
    },
    {
        path: 'indigent',
        loadChildren: () => import('./indigent/indigent.module').then((m) => m.IndigentModule),
    },
    {
        path: 'indigent/subregions/:regionId',
        loadChildren: () =>
            import('./indigent/region/sub-regions/sub-regions.module').then(
                (m) => m.SubRegionModule
            ),
    },
    {
        path: 'indigent/regions/:provinceId',
        loadChildren: () =>
            import('./indigent/region/region.module').then((m) => m.RegionModule),
    },
    {
        path: 'indigent/:subregionId',
        loadChildren: () =>
            import('./indigent/region/sub-regions/indigent/indigent.module').then(
                (m) => m.IndigentModule
            ),
    },
    {
        path: 'indigent/subregions/:regionId/:subregionId/applications',
        loadChildren: () =>
            import('./indigent/region/sub-regions/indigent/indigent.module').then(
                (m) => m.IndigentModule
            ),
    },
    {
        path: 'indigent/view-indigent-applications/:indigentId',
        loadChildren: () =>
            import(
                './indigent/region/sub-regions/indigent/view-indigent-application/view-indigent-application.module'
            ).then((m) => m.ViewIndigentApplicationModule),
    },
    {
        path: 'incidents/provinces/:provinceId/regions',
        component: RegionComponent,
    },
    {
        path: 'incidents/provinces/:provinceId/regions/:regionId/subregions',
        component: SubRegionComponent,
    },
    {
        path: 'incidents/provinces/:provinceId/regions/:regionId/subregions/:subregionId/incidents',
        component: IncidentComponent,
    },
    {
        path: 'incidents/provinces/:provinceId/regions/:regionId/subregions/:subregionId/incidents/:incidentId',
        component: ViewIncidentComponent,
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class PagesRoutingModule { }
