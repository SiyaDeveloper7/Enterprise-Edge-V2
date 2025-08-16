import { HttpErrorResponse } from '@angular/common/http';
import { Component, Inject, Injector, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { EserviceTypeService, GetEserviceTypeDto, CreateEserviceTypeDto, UpdateEserviceTypeDto } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { NewEditType } from '@shared/models/new-edit-type.enum';

@Component({
  selector: 'app-new-edit-eservice-type',
  templateUrl: './new-edit-eservice-type.component.html',
  styleUrls: ['./new-edit-eservice-type.component.scss']
})
export class NewEditEserviceTypeComponent extends AppBaseComponent implements OnInit {
  eServiceTypeForm: FormGroup;

  constructor(
    injector: Injector,
    private readonly fb: FormBuilder,
    private readonly eserviceTypeService: EserviceTypeService,
    private readonly dialogRef: MatDialogRef<NewEditEserviceTypeComponent>,
    @Inject(MAT_DIALOG_DATA) readonly data: { prefix: NewEditType, eServiceType: GetEserviceTypeDto }
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  onSubmit = (): void => {
    if (this.eServiceTypeForm.invalid) return;
    if (this.data.eServiceType) {
      this.update();
    } else {
      this.create();
    }
  };

  private create = (): void => {
    const data: CreateEserviceTypeDto = Object.assign({} as CreateEserviceTypeDto, this.eServiceTypeForm.value);
    this.eserviceTypeService.create(data).subscribe({
      next: (result: GetEserviceTypeDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_CREATE + 'eservice type.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_CREATE + 'eservice type.', error.message ?? error.error);
      }
    });
  };

  private update = (): void => {
    const data: UpdateEserviceTypeDto = Object.assign({} as UpdateEserviceTypeDto, this.data.eServiceType, this.eServiceTypeForm.value);
    this.eserviceTypeService.update(data).subscribe({
      next: (result: GetEserviceTypeDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_UPDATE + 'eservice type.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_UPDATE + 'eservice type.', error.message ?? error.error);
      }
    });
  };

  private initializeForm = (): void => {
    this.eServiceTypeForm = this.fb.group({
      name: ['', [Validators.required]],
      description: ['', []]
    });
    if (this.data.eServiceType) {
      this.eServiceTypeForm.patchValue({
        name: this.data.eServiceType.name,
        description: this.data.eServiceType.description
      });
    }
  };

  handleClose = (): void => {
    if (this.eServiceTypeForm.dirty) {
      this.fuseWarnClose().subscribe((response: string) => {
        if (response === 'confirmed') this.dialogRef.close();
      });
    } else {
      this.dialogRef.close();
    }
  };
}
