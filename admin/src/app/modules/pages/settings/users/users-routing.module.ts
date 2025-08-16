import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersComponent } from '@pages/settings/users/users.component';

const routes: Routes = [
    {
        path: '',
        component: UsersComponent,
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    declarations: [],
})
export class UsersRoutingModule {}
