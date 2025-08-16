import { Component, Injector, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { GetSubregionDto, SubregionService, RegionService, GetRegionDto } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { BreadcrumbItem } from '@shared/models/breadcrumb-item';

@Component({
    selector: 'app-sub-regions',
    templateUrl: './sub-regions.component.html',
    styleUrls: ['./sub-regions.component.scss']
})
export class SubRegionsComponent extends AppBaseComponent implements OnInit {
    private regionId: string;
    private provinceId: string;
    subregions: GetSubregionDto[] = [];
    title: string;
    breadCrumbItems: BreadcrumbItem[] = [
        { name: 'E-Services' },
        { name: 'Province' },
        { name: 'Regions' },
        { name: 'Subregions' },
    ];
    constructor(
        injector: Injector,
         private readonly router: Router,
        private activatedRoute: ActivatedRoute,
        private subregionService: SubregionService,
        private regionService: RegionService,
        private dialog: MatDialog
    ) {
        super(injector);
        this.activatedRoute.params.subscribe({
            next: (values: Params): void => {
                this.regionId = values['regionId'];
                this.provinceId = values['provinceId'];
            },
        });
    }

    ngOnInit(): void {
        this.getSubregions();
        this.getRegion();
    }

    handleViewSubregionClick(subregion: GetSubregionDto): void {
        this.router.navigate([
            '/eservices',
            this.provinceId,
            'regions',
            subregion.regionId,
            'subregions',
            subregion.id,
            'applications'
          ]);
    }


    private getSubregions = (): void => {
        if (this.regionId) {
            this.subregionService.findByRegion(this.regionId).subscribe({
                next: (res: GetSubregionDto[]): void => {
                    this.subregions = res;
                },
                error: (expception: any): void => {
                    this.notify.error(
                        MessagesEnum.FAILED_GET + 'sub-regions',
                        expception.error.message
                    );
                },
            });
        }
    };

    /**
     * TODO: find another way of getting the title
     * cater for refresh
     */
    private getRegion = (): void => {
        if (this.regionId) {
            this.regionService.findOne(this.regionId).subscribe({
                next: (res: GetRegionDto): void => {
                    this.title = res.name;
                },
                error: (expception: any): void => {
                    this.notify.error(
                        MessagesEnum.FAILED_GET + 'region',
                        expception.error.message
                    );
                },
            });
        }
    };

}
