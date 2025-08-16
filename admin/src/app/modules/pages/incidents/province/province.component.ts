import { Component, Injector, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GetProvinceDto, ProvinceService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { BreadcrumbItem } from '@shared/models/breadcrumb-item';

@Component({
    selector: 'app-province',
    templateUrl: './province.component.html',
    styleUrls: ['./province.component.scss'],
})
export class ProvinceComponent extends AppBaseComponent implements OnInit {
    provinces: GetProvinceDto[] = [];
    breadCrumbItems: BreadcrumbItem[] = [
        { name: 'Incidents' },
        {
            name: 'Provinces',
            path: '/',
        },
    ];

    constructor(
        injector: Injector,
        private readonly router: Router,
        private readonly provinceService: ProvinceService
    ) {
        super(injector);
    }

    ngOnInit(): void {
        this.getProvinces();
    }

    viewProvince = (province: GetProvinceDto): Promise<boolean> =>
        this.router.navigate([`incidents/provinces/${province.id}/regions`]);

    private readonly getProvinces = (): void => {
        this.provinceService.filterMany({ countIncidents: true, countRegions: true } as any).subscribe({
            next: (results: GetProvinceDto[]): void => {
                this.provinces = results;
            },
            error: (expception: any): void => {
                this.notify.error(MessagesEnum.FAILED_GET + 'provinces', expception.error.message);
            },
        });
    };
}
