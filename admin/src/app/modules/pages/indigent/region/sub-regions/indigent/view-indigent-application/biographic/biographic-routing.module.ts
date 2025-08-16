import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BiographicComponent } from './biographic.component';

const routes: Routes = [{ path: '', component: BiographicComponent }];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class BiographicRoutingModule {}
