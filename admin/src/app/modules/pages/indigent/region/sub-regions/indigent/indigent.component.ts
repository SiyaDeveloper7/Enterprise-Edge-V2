import { DatePipe } from '@angular/common';
import { Component, Injector, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Params, Router } from '@angular/router';
import {
    GetIndigentDto,
    GetSubregionDto,
    IndigentService,
    SubregionService,
} from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { BreadcrumbItem } from '@shared/models/breadcrumb-item';

@Component({
    selector: 'app-indigent',
    templateUrl: './indigent.component.html',
    styleUrls: ['./indigent.component.scss'],
    providers: [DatePipe]
})
export class IndigentComponent extends AppBaseComponent implements OnInit {
    displayedColumns: string[] = [
        'name',
        'lastName',
        'createdAt',
        'contactNumber',
        'idNumber',
        'actions',
    ];
    private subregionId: string;
    breadCrumbItems: BreadcrumbItem[] = [
        { name: 'Province' },
        { name: 'Regions' },
        { name: 'Subregions' },
        { name: 'Indigents' },
    ];
    subregionDataSource: MatTableDataSource<GetIndigentDto>;
    totalCount: number = 0;
    title: string;

    constructor(
        injector: Injector,
        private activatedRoute: ActivatedRoute,
        private subregionService: SubregionService,
        private indigentService: IndigentService,
        private router: Router,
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
        this.getMunicipality();
        this.getIndigents();
    }
    setPageIndex = (index: number): void => {};

    private getIndigents = (): void => {
        if (this.subregionId) {
            this.indigentService.findManyBySubregionId(this.subregionId).subscribe({
                next: (res: GetIndigentDto[]): void => {
                    console.log(res);
                    
                    this.subregionDataSource = new MatTableDataSource<GetIndigentDto>(res);
                    this.totalCount = res.length;
                },
            });
        }
    };

    private getMunicipality = (): void => {
        if (this.subregionId) {
            this.subregionService.findOneSubregion(this.subregionId).subscribe({
                next: (res: GetSubregionDto): void => {
                    this.title = res.name;
                },
            });
        }
    };

    viewIndigentApplication = (id: string): void => {
        this.router.navigate([`indigent/view-indigent-applications/${id}`]);
    };
}
