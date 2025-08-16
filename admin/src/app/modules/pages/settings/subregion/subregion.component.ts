import { Component, Injector, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { GetSubregionDto, SubregionService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { NewEditSubregionComponent } from './new-edit-subregion/new-edit-subregion.component';
import { NewEditType } from '@shared/models/new-edit-type.enum';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-subregion',
  templateUrl: './subregion.component.html',
  styleUrls: ['./subregion.component.scss']
})
export class SubregionComponent extends AppBaseComponent implements OnInit {
  displayedColumns: string[] = ['name', 'actions'];
  subregions: GetSubregionDto[] = [];
  searchKey: string = '';
  pageSize = 10;
  pageIndex = 1;
  total = 0;
  pagedSubregions: GetSubregionDto[] = [];

  constructor(
    injector: Injector,
    private readonly dialog: MatDialog,
    private readonly router: Router,
    private readonly subregionService: SubregionService,
  ) { super(injector); }

  ngOnInit(): void {
    this.getSubregions();
  }

  newEditSubregion = (existingSubregion?: GetSubregionDto): void => {
    this.dialog.open(NewEditSubregionComponent, {
      minWidth: '60vw',
      disableClose: true,
      data: {
        prefix: existingSubregion ? NewEditType.EDIT : NewEditType.NEW,
        subregion: existingSubregion
      }
    }).afterClosed().subscribe((result: GetSubregionDto) => {
      if (!result) return;
      const updatedList = [...this.subregions.filter(sr => sr.id !== result.id)];
      updatedList.unshift(result);
      this.subregions = updatedList;
    });
  };

  handleView = (subregion: GetSubregionDto): Promise<boolean> => this.router.navigate([]);

  handleDelete = (subregion: GetSubregionDto): void => {
    this.fuseWarnDelete(subregion.name).subscribe((response: string) => {
      if (response !== 'confirmed') return;
      this.subregionService.deleteSubregion(subregion.id).subscribe({
        next: (): void => {
          this.subregions = this.subregions.filter(sr => sr.id !== subregion.id);
          this.notify.success(MessagesEnum.SUCCESSFUL_DELETE + 'subregion');
        },
        error: (error: HttpErrorResponse): void => {
          this.notify.error(MessagesEnum.FAILED_DELETE + 'subregion.', error.message ?? error.error);
        }
      });
    });
  };

  private getSubregions = (): void => {
    this.subregionService.findManySubregion().subscribe({
      next: (results: GetSubregionDto[]): void => {
        this.subregions = results;
        this.total = results.length;
        this.updatePagedData();
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_GET + 'subregion.', error.message ?? error.error);
      }
    });
  };
  
  setPageIndex = (index: number): void => {
    this.pageIndex = index;
    this.updatePagedData();
  };

private updatePagedData = (): void => {
  const start = (this.pageIndex - 1) * this.pageSize;
  const end = start + this.pageSize;
  this.pagedSubregions = this.subregions.slice(start, end);
};
}
