import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SupportingDocumentsRoutingModule } from './supporting-documents-routing.module';
import { SupportingDocumentsComponent } from './supporting-documents.component';
import { SharedModule } from '@shared/shared.module';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DocumentViewerComponent } from '@shared/components/document-viewer/document-viewer.component';
import { UiModule } from '@shared/ui.module';
import { PdfViewerModule } from 'ng2-pdf-viewer';
@NgModule({
    declarations: [SupportingDocumentsComponent, DocumentViewerComponent],
    imports: [
        CommonModule,
        SupportingDocumentsRoutingModule,
        SharedModule,
        MatTooltipModule,
        UiModule,
        PdfViewerModule,
    ],
    exports: [DocumentViewerComponent],
})
export class SupportingDocumentsModule {}
