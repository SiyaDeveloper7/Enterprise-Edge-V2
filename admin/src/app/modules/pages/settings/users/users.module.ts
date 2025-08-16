import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersComponent } from './users.component';
import { UsersRoutingModule } from '@pages/settings/users/users-routing.module';
import {MatTabsModule} from "@angular/material/tabs";
import {SharedModule} from "@shared/shared.module";
import { AdministratorsComponent } from './administrators/administrators.component';
import { NewEditAdministratorsComponent } from './administrators/new-edit-administrators/new-edit-administrators.component';

@NgModule({
    declarations: [UsersComponent, AdministratorsComponent, NewEditAdministratorsComponent],
    imports: [CommonModule, UsersRoutingModule, MatTabsModule, SharedModule],
})
export class UsersModule {}
