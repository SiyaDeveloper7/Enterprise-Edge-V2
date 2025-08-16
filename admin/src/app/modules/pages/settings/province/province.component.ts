import { HttpErrorResponse } from '@angular/common/http';
import { Component, Injector, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { GetProvinceDto, ProvinceService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { NewEditType } from '@shared/models/new-edit-type.enum';
import { NewEditProvinceComponent } from './new-edit-province/new-edit-province.component';

@Component({
  selector: 'app-province',
  templateUrl: './province.component.html',
  styleUrls: ['./province.component.scss']
})
export class ProvinceComponent extends AppBaseComponent implements OnInit {
  displayedColumns: string[] = ['name'];
  provinces: GetProvinceDto[] = [];
  searchValue: string = '';
  searchKey: string = '';

  constructor(
    injector: Injector,
    private readonly dialog: MatDialog,
    private readonly router: Router,
    private readonly provinceService: ProvinceService
  ) { super(injector); }

  ngOnInit(): void {
    this.getProvinces();
  }

  newEditProvince = (existingProvince?: GetProvinceDto): void => {
    this.dialog.open(NewEditProvinceComponent, {
      minWidth: '50vw',
      disableClose: true,
      data: {
        prefix: existingProvince ? NewEditType.EDIT : NewEditType.NEW,
        province: existingProvince
      }
    }).afterClosed().subscribe((result: GetProvinceDto[]) => {
      if (!result || result.length === 0) return;
      this.provinces = [
        ...this.provinces.filter(p => !result.some(r => r.id === p.id)),
        ...result
      ];
    });
  };

  private getProvinces = (): void => {
    this.provinceService.findMany().subscribe({
      next: (results: GetProvinceDto[]): void => {
        this.provinces = results;
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_GET + ' provinces.', error.message ?? error.error);
      }
    });
  };
  setPageIndex = (index: number): void => {
    this.pageIndex = index;
  };
}
