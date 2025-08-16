import { Route } from '@angular/router';
import { AuthGuard } from 'app/core/auth/guards/auth.guard';
import { LayoutComponent } from 'app/layout/layout.component';
import { InitialDataResolver } from 'app/app.resolvers';

export const appRoutes: Route[] = [
    {
        path: 'account',
        loadChildren: () => import('./core/auth/auth.module').then((m) => m.AuthModule),
    },
    { 
      path: 'membership-application', 
      loadChildren: () => import('./modules/public/membership-application/membership-application.module').then(m => m.MembershipApplicationModule)
    },
    { path: 'complete-pages', loadChildren: () => import('./modules/public/shared/complete-page/complete-page.module').then(m => m.CompletePageModule) },
    { path: 'cancel-page', loadChildren: () => import('./modules/public/shared/cancel-page/cancel-page.module').then(m => m.CancelPageModule) },

    { path: '', pathMatch: 'full', redirectTo: 'dashboard' },

    // Pages routes
    {
        path: '',
        component: LayoutComponent,
        resolve: {
            initialData: InitialDataResolver,
        },
        loadChildren: () => import('./modules/pages/pages.module').then((m) => m.PagesModule),
        canActivate: [AuthGuard],
    },
];
