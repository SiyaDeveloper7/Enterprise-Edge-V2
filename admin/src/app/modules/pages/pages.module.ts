import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { PagesRoutingModule } from './pages-routing.module';

@NgModule({
    imports: [
        // Access Token Configuration
        CommonModule,
        PagesRoutingModule,
    ],
    exports: [RouterModule],
    declarations: [],
})
export class PagesModule {}
