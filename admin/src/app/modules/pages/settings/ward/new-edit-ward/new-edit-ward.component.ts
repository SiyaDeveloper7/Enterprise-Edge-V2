import { HttpErrorResponse } from '@angular/common/http';
import { Component, Inject, Injector, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {
  CreateWardDto,
  GetSubregionDto,
  GetWardDto,
  SubregionService,
  UpdateWardDto,
  WardService
} from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { NewEditType } from '@shared/models/new-edit-type.enum';

@Component({
  selector: 'app-new-edit-ward',
  templateUrl: './new-edit-ward.component.html',
  styleUrls: ['./new-edit-ward.component.scss']
})
export class NewEditWardComponent extends AppBaseComponent implements OnInit {
  WardForm: FormGroup;
  subregions: GetSubregionDto[] = [];

  constructor(
    injector: Injector,
    private readonly fb: FormBuilder,
    private readonly wardService: WardService,
    private readonly subregionService: SubregionService,
    private readonly dialogRef: MatDialogRef<NewEditWardComponent>,
    @Inject(MAT_DIALOG_DATA) readonly data: { prefix: NewEditType, ward: GetWardDto }
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.initializeForm();
    this.getSubregions();
  }

  onSubmit = (): void => {
    if (this.WardForm.invalid) return;
    if (this.data.ward) this.update();
    else this.create();
  };

  private create = (): void => {
    if (!this.WardForm.value.subregionId) {
      this.notify.error(MessagesEnum.FAILED_CREATE + 'ward. Subregion must be selected.');
      return;
    }
    const data: CreateWardDto = { ...this.WardForm.value };
    this.wardService.createWard(data).subscribe({
      next: (result: GetWardDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_CREATE + 'ward.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_CREATE + 'ward.', error.message ?? error.error);
      }
    });
  };

  private update = (): void => {
    const data: UpdateWardDto = {
      ...this.data.ward,
      ...this.WardForm.value
    };
    if (!data.subregionId) {
      this.notify.error(MessagesEnum.FAILED_UPDATE + 'ward. Subregion must be selected.');
      return;
    }
    this.wardService.updateWard(data).subscribe({
      next: (result: GetWardDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_UPDATE + 'ward.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_UPDATE + 'ward.', error.message ?? error.error);
      }
    });
  };

  private initializeForm = (): void => {
    this.WardForm = this.fb.group({
      name: ['', Validators.required],
      subregionId: [null, Validators.required] // single subregion
    });

    if (this.data.ward) {
      this.WardForm.patchValue({
        name: this.data.ward.name,
        subregionId: this.data.ward.subregionId
      });
    }
  };

  handleClose = (): void => {
    if (this.WardForm.dirty) {
      this.fuseWarnClose().subscribe((response: string) => {
        if (response === 'confirmed') this.dialogRef.close();
      });
    } else this.dialogRef.close();
  };

  private getSubregions = (): void => {
    this.subregionService.findManySubregion().subscribe({
      next: (results: GetSubregionDto[]): void => {
        this.subregions = results;
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_GET + 'subregions.', error.message ?? error.error);
      }
    });
  };
}
