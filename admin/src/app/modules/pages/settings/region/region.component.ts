import { Component, Injector, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { GetRegionDto, RegionService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { NewEditRegionComponent } from './new-edit-region/new-edit-region.component';
import { NewEditType } from '@shared/models/new-edit-type.enum';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-region',
  templateUrl: './region.component.html',
  styleUrls: ['./region.component.scss']
})
export class RegionComponent extends AppBaseComponent implements OnInit {
  displayedColumns: string[] = ['name', 'actions'];
  regions: GetRegionDto[] = [];
  searchKey: string = '';
    pageSize = 10;
  pageIndex = 1;
  total = 0;
  pagedRegions: GetRegionDto[] = [];

  constructor(
    injector: Injector,
    private readonly dialog: MatDialog,
    private readonly router: Router,
    private readonly regionService: RegionService
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.getRegions();
  }

  newEditRegion = (existingRegion?: GetRegionDto): void => {
    this.dialog.open(NewEditRegionComponent, {
      minWidth: '60vw',
      disableClose: true,
      data: {
        prefix: existingRegion ? NewEditType.EDIT : NewEditType.NEW,
        region: existingRegion
      }
    }).afterClosed()
      .subscribe((result: any) => {
        if (!result) return;
        const updated = this.regions.filter(r => r.id !== result.id);
        updated.unshift(result);
        this.regions = updated;
      });
  };

  handleView = (region: GetRegionDto): Promise<boolean> => this.router.navigate([]);

  handleDelete = (region: GetRegionDto): void => {
    this.fuseWarnDelete(region.name).subscribe((response: string) => {
      if (response !== 'confirmed') return;
      this.regionService._delete(region.id).subscribe({
        next: (result: GetRegionDto): void => {
          this.regions = this.regions.filter(r => r.id !== region.id);
          this.notify.success(MessagesEnum.SUCCESSFUL_DELETE + 'region');
        },
        error: (error: HttpErrorResponse): void => {
          this.notify.error(MessagesEnum.FAILED_DELETE + 'region.', error.message ?? error.error);
        }
      });
    });
  };

  private getRegions(): void {
    this.regionService.findMany().subscribe({
      next: (results: GetRegionDto[]): void => {
        this.regions = results;
        this.total = results.length;
        this.updatePagedData();
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_GET + 'region.', error.message ?? error.error);
      }
    });
  }
  
  setPageIndex = (index: number): void => {
    this.pageIndex = index;
    this.updatePagedData();
  };

private updatePagedData = (): void => {
  const start = (this.pageIndex - 1) * this.pageSize;
  const end = start + this.pageSize;
  this.pagedRegions = this.regions.slice(start, end);
};
}
