import { HttpErrorResponse } from '@angular/common/http';
import { Component, Injector, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GetEserviceTypeDto, EserviceTypeService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { NewEditType } from '@shared/models/new-edit-type.enum';
import { NewEditEserviceTypeComponent } from './new-edit-eservice-type/new-edit-eservice-type.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-eservice-types',
  templateUrl: './eservice-types.component.html',
  styleUrls: ['./eservice-types.component.scss']
})
export class EserviceTypesComponent extends AppBaseComponent implements OnInit {
  eServiceTypes: GetEserviceTypeDto[] = [];
  displayedColumns: string[] = [
    'name',
    'description',
    'actions',
  ];
  constructor(
    injector: Injector,
    private eserviceTypeService: EserviceTypeService,
    private router: Router,
    private dialog: MatDialog
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.getEServiceTypes();
  }

  newEditEServiceType = (eServiceType?: GetEserviceTypeDto): void => {
    this.dialog.open(NewEditEserviceTypeComponent, {
      minWidth: '60vw',
      disableClose: true,
      data: {
        prefix: eServiceType ? NewEditType.EDIT : NewEditType.NEW,
        eServiceType: eServiceType
      },
    })
      .afterClosed()
      .subscribe((result: any) => {
        if (!result) return;
        const eServiceTypes: GetEserviceTypeDto[] = [...this.eServiceTypes.filter((eServiceType: GetEserviceTypeDto) => eServiceType.id !== result.id)];
        eServiceTypes.unshift(result);
        this.eServiceTypes = eServiceTypes;
      });
  };


  handleSearch = (value: string): void => { };

  handleView = (eServiceType: GetEserviceTypeDto): Promise<boolean> => {
    return this.router.navigate([]);
  }

  handleDelete = (eServiceType: any): void => {
    this.fuseWarnDelete(eServiceType.name).subscribe((response: string) => {
      if (response !== 'confirmed') return;
      this.eserviceTypeService._delete(eServiceType.id).subscribe({
        next: (result: GetEserviceTypeDto): void => {
          this.eServiceTypes = [...this.eServiceTypes.filter((eServiceType: GetEserviceTypeDto) => eServiceType.id !== result.id)];
          this.notify.success(MessagesEnum.SUCCESSFUL_DELETE + ' e-service type');
        },
        error: (error: HttpErrorResponse): void => {
          this.notify.error(MessagesEnum.FAILED_DELETE + ' e-service type.', error.message ?? error.error);
        },
      });
    })
    const eServiceTypes: GetEserviceTypeDto[] = [...this.eServiceTypes.filter(u => u.id !== eServiceType.id)];
    eServiceTypes.unshift(eServiceType);
    this.eServiceTypes = eServiceTypes;
  };


  setPageIndex = (index: number) => { };

  private getEServiceTypes = (): void => {
    this.eserviceTypeService.findMany().subscribe({
      next: (res: GetEserviceTypeDto[]): void => {
        this.eServiceTypes = res;
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_GET + 'e-service types.', error.message ?? error.error);
      }
    });
  };

}
