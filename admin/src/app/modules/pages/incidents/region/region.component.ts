import { Component, Injector, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { GetProvinceDto, GetRegionDto, ProvinceService, RegionService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { BreadcrumbItem } from '@shared/models/breadcrumb-item';

@Component({
  selector: 'app-region',
  templateUrl: './region.component.html',
  styleUrls: ['./region.component.scss']
})
export class RegionComponent extends AppBaseComponent implements OnInit {
  provinceId: string = null;
  province: GetProvinceDto;
  regions: GetRegionDto[] = [];
  breadCrumbItems: BreadcrumbItem[] = [
    { name: 'Incidents' },
    { name: 'Provinces' },
    {
      name: 'Regions',
      path: '/',
    },
  ];
  searchValue: FormControl<string> = new FormControl();

  constructor(
    injector: Injector,
    private readonly router: Router,
    private readonly activatedRoute: ActivatedRoute,
    private readonly provinceService: ProvinceService,
    private readonly regionService: RegionService
  ) {
    super(injector);
    this.activatedRoute.params?.subscribe({
      next: (values: Params): void => {
        this.provinceId = values['provinceId'];
      },
    });
  }

  ngOnInit(): void {
    this.getRegions(true);
    this.searchValue.valueChanges.subscribe((value: string) => {
      if (value && value.length > 2) this.getRegions(false, value);
      else this.getRegions(false);
    });
  }

  viewRegion = (region: GetRegionDto): Promise<boolean> =>
    this.router.navigate([
      `incidents/provinces/${this.provinceId}/regions/${region.id}/subregions`,
    ]);

  private readonly getRegions = (getProvince: boolean, name?: string): void => {
    this.regionService
      .filterMany({
        provinceId: this.provinceId,
        countIncidents: true,
        name,
        getProvince,
      } as any)
      .subscribe({
        next: (results: GetRegionDto[]): void => {
          if (results.length === 0) return;
          this.regions = results;
          if (getProvince) this.province = results[0].province;
        },
        error: (expception: any): void => {
          this.notify.error(
            MessagesEnum.FAILED_GET + 'regions',
            expception.error.message
          );
        },
      });
  };
}
