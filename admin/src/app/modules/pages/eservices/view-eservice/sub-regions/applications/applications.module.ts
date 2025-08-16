import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApplicationsComponent } from './applications.component';
import { SharedModule } from '@shared/shared.module';
import { ViewDocumentComponent } from './view-document/view-document.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SupportingDocumentsModule } from '@pages/indigent/region/sub-regions/indigent/view-indigent-application/supporting-documents/supporting-documents.module';
import { ApplicationsRoutingModule } from './applications-routing.module';

@NgModule({
    declarations: [ApplicationsComponent, ViewDocumentComponent],
    imports: [
        CommonModule,
        ApplicationsRoutingModule,
        SharedModule,
        SupportingDocumentsModule,
        MatTooltipModule,
    ],
})
export class ApplicationsModule {}
