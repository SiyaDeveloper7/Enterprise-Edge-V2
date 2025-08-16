import { Component, Injector, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { GetWardDto, WardService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { NewEditWardComponent } from './new-edit-ward/new-edit-ward.component';
import { NewEditType } from '@shared/models/new-edit-type.enum';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-ward',
  templateUrl: './ward.component.html',
  styleUrls: ['./ward.component.scss']
})
export class WardComponent extends AppBaseComponent implements OnInit {
  displayedColumns: string[] = ['name', 'actions'];
  wards: GetWardDto[] = [];
  searchKey: string = '';
  pageSize = 10;
  pageIndex = 1;
  total = 0;
  pagedWards: GetWardDto[] = [];

  constructor(
    injector: Injector,
    private readonly dialog: MatDialog,
    private readonly router: Router,
    private readonly wardService: WardService,
  ) { super(injector); }

  ngOnInit(): void {
    this.getWards();
  }

  newEditWard = (existingWard?: GetWardDto): void => {
    this.dialog.open(NewEditWardComponent, {
      minWidth: '60vw',
      disableClose: true,
      data: {
        prefix: existingWard ? NewEditType.EDIT : NewEditType.NEW,
        ward: existingWard
      }
    }).afterClosed()
      .subscribe((result: GetWardDto) => {
        if (!result) return;
        const wards: GetWardDto[] = [...this.wards.filter(w => w.id !== result.id)];
        wards.unshift(result);
        this.wards = wards;
      });
  };

  handleView = (ward: GetWardDto): Promise<boolean> => this.router.navigate([]);

  handleDelete = (ward: GetWardDto): void => {
    this.fuseWarnDelete(ward.name).subscribe((response: string) => {
      if (response !== 'confirmed') return;
      this.wardService.deleteWard(ward.id).subscribe({
        next: (): void => {
          this.wards = this.wards.filter(w => w.id !== ward.id);
          this.notify.success(MessagesEnum.SUCCESSFUL_DELETE + 'ward');
        },
        error: (error: HttpErrorResponse): void => {
          this.notify.error(MessagesEnum.FAILED_DELETE + 'ward.', error.message ?? error.error);
        }
      });
    });
  };

  private getWards = (): void => {
    this.wardService.findManyWard().subscribe({
      next: (results: GetWardDto[]): void => {
        this.wards = results;
        this.total = results.length;
        this.updatePagedData();
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_GET + 'wards.', error.message ?? error.error);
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
  this.pagedWards = this.wards.slice(start, end);
};
}
