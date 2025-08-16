import { Component, Injector, OnInit } from '@angular/core';
import { BreadcrumbItem } from '@shared/models/breadcrumb-item';
import { ActivatedRoute, Params } from '@angular/router';
import { GetUserDto } from '@openapi/model/getUserDto';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MatTableDataSource } from '@angular/material/table';
import { SupportingDocumentService } from '@openapi/api/supportingDocument.service';
import { GetSupportingDocumentDto } from '@openapi/model/getSupportingDocumentDto';
import { MatDialog } from '@angular/material/dialog';
import { ViewDocumentComponent } from './view-document/view-document.component';
import { SubregionService } from '@openapi/index';

@Component({
    selector: 'app-applications',
    templateUrl: './applications.component.html',
    styleUrls: ['./applications.component.scss'],
})
export class ApplicationsComponent extends AppBaseComponent implements OnInit {
    private subregionId: string;
    applications: [] = [];
    title: string = 'Applications';
    breadCrumbItems: BreadcrumbItem[] = [
        { name: 'E-Services' },
        { name: 'Province' },
        { name: 'Districts' },
        { name: 'Subregions' },
        { name: 'Applications' },
    ];
    userDataSource: MatTableDataSource<GetUserDto>;
    displayedColumns: string[] = [
        'firstName',
        'lastName',
        'phoneNumber',
        'emailAddress',
        'actions',
    ];
    constructor(
        injector: Injector,
        private activatedRoute: ActivatedRoute,
        private subregionService: SubregionService,
        private supportingDocumentService: SupportingDocumentService,
        private dialog: MatDialog
    ) {
        super(injector);
        this.activatedRoute.params.subscribe({
            next: (values: Params): void => {
                this.subregionId = values['subregionId'];
            },
        });
    }

    ngOnInit(): void {
        this.getSubregionApplications();
    }

    setPageIndex(index: number) {
        const prevPageSize = this.pageSize;
        this.pageIndex = index;
        this.skipCount = (this.pageIndex - 1) * prevPageSize;
        this.getSubregionApplications();
    }

    viewDocuments = (userId: string, userName: string): void => {
        this.getDocuments(userId, userName);
    };
    private getSubregionApplications = (): void => {
        if (this.subregionId) {
            this.subregionService.getEServiceApplications(this.subregionId).subscribe({
                next: (res: GetUserDto[]): void => {
                    this.userDataSource = new MatTableDataSource(res);
                },
                error: (): void => {},
            });
        }
    };

    private getDocuments = (userId: string, userName: string): void => {
        this.supportingDocumentService.findManyByUserId(userId).subscribe({
            next: (res: GetSupportingDocumentDto[]): void => {
                this.dialog.open(ViewDocumentComponent, {
                    minWidth: '70vw',
                    data: {
                        documents: res,
                        userName,
                    },
                });
            },
            error: () => {},
        });
    };
}
