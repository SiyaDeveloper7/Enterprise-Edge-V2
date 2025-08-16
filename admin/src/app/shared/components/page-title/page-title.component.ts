import { Component, Input } from '@angular/core';
import { BreadcrumbItem } from '@shared/models/breadcrumb-item';
import { Location } from '@angular/common';

@Component({
    selector: 'app-page-title',
    templateUrl: './page-title.component.html',
    styleUrls: ['./page-title.component.scss'],
})
export class PageTitleComponent {
    constructor(private location: Location) {}
    @Input() title: string;
    @Input() breadcrumbItems: BreadcrumbItem[] = [];
    @Input() displayBackButton = true;

    onBack() {
        this.location.back();
    }
}
