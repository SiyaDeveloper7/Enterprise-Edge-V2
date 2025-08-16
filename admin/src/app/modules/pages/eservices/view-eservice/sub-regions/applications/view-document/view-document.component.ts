import { Component, Inject, OnInit } from '@angular/core';
import { GetSupportingDocumentDto } from '@openapi/model/getSupportingDocumentDto';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { DocumentViewerComponent } from '@shared/components/document-viewer/document-viewer.component';

@Component({
    selector: 'app-view-document',
    templateUrl: './view-document.component.html',
    styleUrls: ['./view-document.component.scss'],
})
export class ViewDocumentComponent implements OnInit {
    documents: GetSupportingDocumentDto[];
    userName: string;
    constructor(
        @Inject(MAT_DIALOG_DATA)
        public data: {
            documents: GetSupportingDocumentDto[];
            userName: string;
        },
        private dialog: MatDialog
    ) {
        this.documents = this.data.documents;
        this.userName = this.data.userName;
    }

    ngOnInit(): void {}

    openDocument = (url: string) => {
        this.dialog.open(DocumentViewerComponent, {
            minWidth: '60vw',
            data: {
                documentUrl: url,
                fileType: 'pdf',
            },
        });
    };
}
