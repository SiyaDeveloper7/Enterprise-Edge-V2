import { Component, Injector, OnInit } from '@angular/core';
import { GetRegionDto } from '@openapi/model/getRegionDto';
import { BreadcrumbItem } from '@shared/models/breadcrumb-item';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { RegionService } from '@openapi/api/region.service';
import { ProvinceService } from '@openapi/api/province.service';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { GetProvinceDto } from '@openapi/model/getProvinceDto';
import { MessagesEnum } from '@shared/enums/messages.enum';

@Component({
    selector: 'app-view-eservice',
    templateUrl: './view-eservice.component.html',
    styleUrls: ['./view-eservice.component.scss'],
})
export class ViewEserviceComponent extends AppBaseComponent implements OnInit {
    provinceId: string;
    regions: GetRegionDto[] = [];
    title: string;
    totalCount: number = 0;
    regionsPageSize: number = 8;

    breadCrumbItems: BreadcrumbItem[] = [
        { name: 'E-Services' },
        { name: 'Provinces' },
        { name: 'Regions' },
    ];
    constructor(
        injector: Injector,
        private router: Router,
        private dialog: MatDialog,
        private activatedRoute: ActivatedRoute,
        private regionService: RegionService,
        private provinceService: ProvinceService
    ) {
        super(injector);
        this.activatedRoute.params.subscribe({
            next: (values: Params): void => {
                this.provinceId = values['provinceId'];
            },
        });
    }

    ngOnInit(): void {
        this.getProvince();
        this.getRegions();
    }

    private getRegions = () => {
        this.regionService.findByProvince(this.provinceId).subscribe({
            next: (res: GetRegionDto[]): void => {
                this.regions = res;
            },
            error: (expception: any): void => {
                this.notify.error(
                    MessagesEnum.FAILED_GET + 'regions',
                    expception.error.message
                );
            },
        });
    };

    /**
     * TODO:
     * Find another way of getting the province name (title)
     * cater for refresh
     */
    private getProvince = () => {
        this.provinceService.findOne(this.provinceId).subscribe({
            next: (res: GetProvinceDto): void => {
                this.title = res.name;
            },
            error: (expception: any): void => {
                this.notify.error(
                    MessagesEnum.FAILED_GET + 'provinces',
                    expception.error.message
                );
            },
        });
    };
}
