import { Component, Injector, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { GetRegionDto, GetSubregionDto, RegionService, SubregionService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { BreadcrumbItem } from '@shared/models/breadcrumb-item';

@Component({
  selector: 'app-sub-region',
  templateUrl: './sub-region.component.html',
  styleUrls: ['./sub-region.component.scss']
})
export class SubRegionComponent extends AppBaseComponent implements OnInit {
  regionId: string = null;
  region: GetRegionDto;
  subregions: GetSubregionDto[] = [];
  subregionDataSource: MatTableDataSource<GetSubregionDto> = new MatTableDataSource([]);
  searchValue: FormControl<string> = new FormControl();
  displayedColumns: string[] = ['name', 'incidents', 'actions'];
  breadCrumbItems: BreadcrumbItem[] = [
    { name: 'Incidents' },
    { name: 'Provinces' },
    { name: 'Regions' },
    {
      name: 'Subregions',
      path: '/',
    },
  ];

  constructor(
    injector: Injector,
    private readonly router: Router,
    private readonly activatedRoute: ActivatedRoute,
    private readonly regionService: RegionService,
    private readonly subregionService: SubregionService
  ) {
    super(injector);
    this.activatedRoute.params?.subscribe({
      next: (values: Params): void => {
        this.regionId = values['regionId'];
      },
    });
  }

  ngOnInit(): void {
    this.getSubregions(true);
    this.searchValue.valueChanges.subscribe((value: string) => {
      if (value && value.length > 2) this.getSubregions(false, value);
      else this.getSubregions(false);
    });
  }

  viewSubregion = (subregion: GetSubregionDto): Promise<boolean> =>
    this.router.navigate([
      `incidents/provinces/${this.region.provinceId}/regions/${subregion.regionId}/subregions/${subregion.id}/incidents`,
    ]);

  private readonly getSubregions = (getRegion: boolean, name?: string): void => {
    this.subregionService
      .filterMany({
        regionId: this.regionId,
        countIncidents: true,
        getRegion,
        name,
      } as any)
      .subscribe({
        next: (results: GetSubregionDto[]): void => {
          if (results.length === 0) return;
          if (getRegion) this.region = results[0].region;
          this.subregions = results;
          this.subregionDataSource = new MatTableDataSource(
            this.setTableData([...results])
          );
          this.totalCount = results.length;
        },
        error: (expception: any): void => {
          this.notify.error(
            MessagesEnum.FAILED_GET + 'sub-regions',
            expception.error.message
          );
        },
      });
  };

  paginate = (index: number): MatTableDataSource<GetSubregionDto> =>
  (this.subregionDataSource = new MatTableDataSource(
    this.changePageIndex(index, this.subregions)
  ));
}
