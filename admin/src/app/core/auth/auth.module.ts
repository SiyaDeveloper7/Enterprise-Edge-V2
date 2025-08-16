import { NgModule } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';
import { AuthService } from './auth.service';

const routes: Routes = [
    {
        path: 'login',
        loadChildren: () =>
            import('../../modules/auth/sign-in/sign-in.module').then((m) => m.AuthSignInModule),
    },
    {
        path: 'forgot-password',
        loadChildren: () =>
            import('../../modules/auth/forgot-password/forgot-password.module').then(
                (m) => m.AuthForgotPasswordModule
            ),
    },
];

@NgModule({
    imports: [HttpClientModule, RouterModule.forChild(routes)],
    providers: [
        AuthService,
        // {
        //     provide: HTTP_INTERCEPTORS,
        //     useClass: AuthInterceptor,
        //     multi: true,
        // },
    ],
})
export class AuthModule {}
