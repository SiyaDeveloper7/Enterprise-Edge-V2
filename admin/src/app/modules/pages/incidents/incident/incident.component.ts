import { Component, Injector, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Params, Router } from '@angular/router';
import {
    GetIncidentDto,
    GetSubregionDto,
    IncidentService,
    IncidentStatusEnum,
    SubregionService,
} from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { BreadcrumbItem } from '@shared/models/breadcrumb-item';

@Component({
    selector: 'app-incident',
    templateUrl: './incident.component.html',
    styleUrls: ['./incident.component.scss'],
})
export class IncidentComponent extends AppBaseComponent implements OnInit {
    incidentStatusEnum: typeof IncidentStatusEnum = IncidentStatusEnum;
    subregionId: string = null;
    provinceId: string = null;
    subregion: GetSubregionDto;
    incidents: GetIncidentDto[] = [];
    incidentsDataSource: MatTableDataSource<GetIncidentDto> = new MatTableDataSource([]);
    displayedColumns: string[] = [
        'citizen',
        'reference',
        'description',
        'date',
        'status',
        'images',
        'actions',
    ];
    breadCrumbItems: BreadcrumbItem[] = [
        { name: 'Incidents' },
        { name: 'Provinces' },
        { name: 'Regions' },
        { name: 'Subregions' },
        {
            name: 'View',
            path: '/',
        },
    ];

    searchValue: FormControl<string> = new FormControl();

    constructor(
        injector: Injector,
        private readonly router: Router,
        private readonly activatedRoute: ActivatedRoute,
        private readonly incidentService: IncidentService,
        private readonly subregionService: SubregionService
    ) {
        super(injector);
        this.activatedRoute.params?.subscribe({
            next: (values: Params): void => {
                this.subregionId = values['subregionId'];
                this.provinceId = values['provinceId'];
            },
        });
    }

    ngOnInit(): void {
        this.getIncidents();
        this.searchValue.valueChanges.subscribe((value: string) => {
            if (value && value.length > 2) this.filterIncidents(value);
            else this.filterIncidents();
        });
    }

    viewIncident = (incident: GetIncidentDto): Promise<boolean> =>
        this.router.navigate([
            `incidents/provinces/${this.provinceId}/regions/${this.subregion.regionId}/subregions/${incident.subregionId}/incidents/${incident.id}`,
        ]);

    triggerIncident = (incident: GetIncidentDto): void => {
        this.fuseConfirmSubmission({
            title: 'Are you sure you want to close this incident?',
            message: 'If you proceed you will not be able to reopen this incident.',
        } as any).subscribe((result: string) => {
            if (result === 'confirmed') this.closeIncident(incident.id);
        });
    };

    private closeIncident = (id: string): void => {
        this.incidentService.updateStatus(id, IncidentStatusEnum.Closed).subscribe({
            next: (result: GetIncidentDto): void => {
                const index: number = this.incidents.findIndex((x: GetIncidentDto) => x.id === id);
                if (index === -1) return;
                const update: GetIncidentDto = Object.assign(this.incidents[index], result);
                this.incidents[index] = update;
                this.incidentsDataSource = new MatTableDataSource(
                    this.setTableData([...this.incidents])
                );
                this.totalCount = this.incidents.length;
                this.changePageIndex(0, this.incidents);
                this.notify.success('Successfully closed incident.');
            },
            error: (error: any): void => {
                this.notify.error('Failed to close incident.', error);
            },
        });
    };

    private readonly getIncidents = (): void => {
        this.subregionService
            .filterMany({
                subregionId: this.subregionId,
                getIncidents: true,
                countIncidentImages: true,
                getUser: true,
            } as any)
            .subscribe({
                next: (results: GetSubregionDto[]): void => {
                    if (results.length === 0) return;
                    this.subregion = results[0];
                    this.incidents = [...results[0].incidents];
                    this.incidentsDataSource = new MatTableDataSource(
                        this.setTableData([...results[0].incidents])
                    );
                    this.totalCount = results[0].incidents.length;
                },
                error: (exception: any): void => {
                    this.notify.error(
                        MessagesEnum.FAILED_GET + 'incidents.',
                        exception.error.message
                    );
                },
            });
    };

    private readonly filterIncidents = (searchValue?: string): void => {
        this.incidentService
            .findMany({
                subregionId: this.subregionId,
                countImages: true,
                searchValue,
                getUser: true,
            } as any)
            .subscribe({
                next: (results: GetIncidentDto[]): void => {
                    this.incidents = [...results];
                    this.incidentsDataSource = new MatTableDataSource(
                        this.setTableData([...results])
                    );
                    this.totalCount = results.length;
                },
                error: (exception: any): void => {
                    this.notify.error(
                        MessagesEnum.FAILED_GET + 'incidents.',
                        exception.error.message
                    );
                },
            });
    };

    paginate = (index: number): MatTableDataSource<GetIncidentDto> =>
        (this.incidentsDataSource = new MatTableDataSource(
            this.changePageIndex(index, this.incidents)
        ));
}
