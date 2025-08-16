import { Component, Injector, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GetRegionDto, RegionService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';

@Component({
  selector: 'app-region-card',
  templateUrl: './region-card.component.html',
  styleUrls: ['./region-card.component.scss']
})
export class RegionCardComponent extends AppBaseComponent implements OnInit {
  @Input() region: GetRegionDto;
  @Input() fromSettings?: boolean = true;
  totalCount: number = 0;
  constructor(
    injector: Injector,
    private router: Router,
    private regionService: RegionService
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.totalCount = this.region?.totalSubregions ?? 0;
   }

  viewRegion = (id: string): void => {
    if (this.fromSettings) {
      this.router.navigate([`indigent/subregions/${id}`]);
    } else {
      console.log(this.router.url);
      this.router.navigate([`${this.router.url}/${id}/subregions`]);
    }
  };

}
