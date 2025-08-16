import { Component, Injector, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { GetProvinceDto, GetRegionDto, ProvinceService, RegionService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { BreadcrumbItem } from '@shared/models/breadcrumb-item';

@Component({
  selector: 'app-region',
  templateUrl: './region.component.html',
  styleUrls: ['./region.component.scss']
})
export class RegionComponent extends AppBaseComponent implements OnInit {
  provinceId: string;
  regions: GetRegionDto[] = [];
  title: string;
  totalCount: number = 0;
  regionsPageSize: number = 8;

  breadCrumbItems: BreadcrumbItem[] = [{ name: 'Provinces' }, { name: 'Regions' }];
  constructor(
      injector: Injector,
      private router: Router,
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

  setPageIndex(index: number): void {}

  private getRegions = () => {
      this.regionService.findByProvince(this.provinceId).subscribe({
          next: (res: GetRegionDto[]): void => {
              this.regions = res;
          },
      });
  };

  private getProvince = () => {
      this.provinceService.findOne(this.provinceId).subscribe({
          next: (res: GetProvinceDto): void => {
              this.title = res.name;
          },
      });
  };
}
