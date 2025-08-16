import { Component, Injector, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { GetSubregionDto, SubregionService, RegionService, GetRegionDto } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { BreadcrumbItem } from '@shared/models/breadcrumb-item';

@Component({
  selector: 'app-sub-regions',
  templateUrl: './sub-regions.component.html',
  styleUrls: ['./sub-regions.component.scss']
})
export class SubRegionsComponent extends AppBaseComponent implements OnInit {

 regionId: string;
    subregions: GetSubregionDto[] = [];
    title: string;
    totalCount: number = 0;
    regionsPageSize: number = 8;

    breadCrumbItems: BreadcrumbItem[] = [
        { name: 'Provinces' },
        { name: 'Regions' },
        { name: 'Subregion' },
    ];
    constructor(
        injector: Injector,
        private activatedRoute: ActivatedRoute,
        private subregionService: SubregionService,
        private regionService: RegionService
    ) {
        super(injector);
        this.activatedRoute.params.subscribe({
            next: (values: Params): void => {
                this.regionId = values['regionId'];
            },
        });
    }

    ngOnInit(): void {
        this.getProvince();
        this.getRegions();
    }

    setPageIndex(index: number): void {}

    private getRegions = () => {
        this.subregionService.findByRegion(this.regionId).subscribe({
            next: (res: GetSubregionDto[]): void => {
                this.subregions = res;
            },
        });
    };

    private getProvince = () => {
        this.regionService.findOne(this.regionId).subscribe({
            next: (res: GetRegionDto): void => {
                this.title = res.name;
            },
        });
    };

}
