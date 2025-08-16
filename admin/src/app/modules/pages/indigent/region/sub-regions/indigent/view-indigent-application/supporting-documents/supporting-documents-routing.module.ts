import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SupportingDocumentsComponent } from './supporting-documents.component';

const routes: Routes = [{ path: '', component: SupportingDocumentsComponent }];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class SupportingDocumentsRoutingModule {}
