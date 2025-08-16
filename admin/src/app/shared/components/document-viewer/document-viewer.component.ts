import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-document-viewer',
  templateUrl: './document-viewer.component.html',
  styleUrls: ['./document-viewer.component.scss']
})
export class DocumentViewerComponent implements OnInit {
  documentUrl: string;
  fileType: string;
  constructor(@Inject(MAT_DIALOG_DATA) public data: { documentUrl: string; fileType: string }) {}

  ngOnInit(): void {
      this.documentUrl = this.data.documentUrl;
      this.fileType = this.data.fileType;
  }

}
