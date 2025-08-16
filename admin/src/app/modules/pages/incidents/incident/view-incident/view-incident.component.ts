import { Component, Injector, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { GetIncidentDto, GetUploadDto, IncidentService, IncidentStatusEnum } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { BreadcrumbItem } from '@shared/models/breadcrumb-item';
import { environment } from 'environments/environment';

@Component({
    selector: 'app-view-incident',
    templateUrl: './view-incident.component.html',
    styleUrls: ['./view-incident.component.scss'],
})
export class ViewIncidentComponent extends AppBaseComponent implements OnInit {
    incidentStatusEnum: typeof IncidentStatusEnum = IncidentStatusEnum;
    incidentId: string;
    incident: GetIncidentDto;
    // mapsURL: string = `https://maps.googleapis.com/maps/api/staticmap?center=_LAT,_LONG&zoom=15&size=600x300&maptype=roadmap&markers=color:red%7Clabel:A%7C_LAT,_LONG&key=${environment.googleMapsApiKey}`;
    breadCrumbItems: BreadcrumbItem[] = [
        { name: 'Incidents' },
        { name: 'Provinces' },
        { name: 'Regions' },
        { name: 'Subregions' },
        { name: 'Incident' },
        {
            name: 'View',
            path: '/',
        },
    ];

    constructor(
        injector: Injector,
        private readonly activatedRoute: ActivatedRoute,
        private readonly incidentService: IncidentService
    ) {
        super(injector);
        this.activatedRoute.params?.subscribe({
            next: (values: Params): void => {
                this.incidentId = values['incidentId'];
            },
        });
    }

    ngOnInit(): void {
        if (this.incidentId) this.getIncident();
    }

    closeIncident = (): void => {
        this.incidentService
            .updateStatus(this.incidentId, this.incidentStatusEnum.Closed)
            .subscribe({
                next: (result: GetIncidentDto): void => {
                    this.incident = Object.assign(this.incident, result);
                    this.notify.success('Successfully closed incident.');
                },
                error: (error: any): void => {
                    this.notify.error('Failed to close incident.', error);
                },
            });
    };

    private getIncident = (): void => {
        this.incidentService.findOne(this.incidentId).subscribe({
            next: (result: GetIncidentDto): void => {
                this.incident = result;
                const lat: string = result.coordinates.latitude.toString();
                const long: string = result.coordinates.longitude.toString();
                // this.mapsURL = this.mapsURL
                //     .replaceAll('_LAT', result.coordinates.latitude.toString())
                //     .replaceAll('_LONG', result.coordinates.longitude.toString());
            },
            error: (error: any): void => {
                this.notify.error(MessagesEnum.FAILED_GET + 'incident.', error.error.message);
            },
        });
    };
}
