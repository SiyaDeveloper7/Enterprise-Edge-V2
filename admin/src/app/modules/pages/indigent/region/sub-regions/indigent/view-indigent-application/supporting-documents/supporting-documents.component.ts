import { Component, Injector, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { GetSupportingDocumentDto, SupportingDocumentService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { getDocumentType } from '@shared/helpers/get-document-type';
import { openDocument } from '@shared/helpers/open-pdf-document';

@Component({
    selector: 'app-supporting-documents',
    templateUrl: './supporting-documents.component.html',
    styleUrls: ['./supporting-documents.component.scss'],
})
export class SupportingDocumentsComponent extends AppBaseComponent implements OnInit {
    indigentId: string;
    documents: GetSupportingDocumentDto[];
    constructor(
        injector: Injector,
        private router: Router,
        private documentsService: SupportingDocumentService,
        private dialog: MatDialog
    ) {
        super(injector);
        const state = this.router.getCurrentNavigation()?.extras?.state;
        this.indigentId = state?.indigentId;
    }

    ngOnInit(): void {
        this.getDOcuments();
    }
    getDOcuments() {
        this.documentsService.findManyByIndigentId(this.indigentId).subscribe({
            next: (res: GetSupportingDocumentDto[]) => {
                this.documents = res;
            },
            error: (error: any) => {
                this.notify.error('Error fetching documents', error);
            },
        });
    }

    viewDocument = (documentUrl: string) => {
        const fileType = getDocumentType(documentUrl);
        openDocument(documentUrl, this.dialog, fileType);
    };
}
