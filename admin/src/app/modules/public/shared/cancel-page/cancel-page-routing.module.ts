import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CancelPageComponent } from './cancel-page.component';

const routes: Routes = [{ path: '', component: CancelPageComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CancelPageRoutingModule { }
