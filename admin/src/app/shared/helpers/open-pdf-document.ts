import { MatDialog } from '@angular/material/dialog';
import { DocumentViewerComponent } from '@shared/components/document-viewer/document-viewer.component';

export function openDocument(documentUrl: string, dialog: MatDialog, fileType: string) {
    dialog.open(DocumentViewerComponent, {
        minWidth: '80vw',
        data: {
            documentUrl: documentUrl,
            fileType: fileType,
        },
    });
}
