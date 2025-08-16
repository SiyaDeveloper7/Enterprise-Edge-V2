import { HttpErrorResponse } from '@angular/common/http';
import { Component, Inject, Injector, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {
  CreateRegionDto,
  GetProvinceDto,
  GetRegionDto,
  ProvinceService,
  RegionService,
  UpdateRegionDto
} from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { NewEditType } from '@shared/models/new-edit-type.enum';

@Component({
  selector: 'app-new-edit-region',
  templateUrl: './new-edit-region.component.html',
  styleUrls: ['./new-edit-region.component.scss']
})
export class NewEditRegionComponent extends AppBaseComponent implements OnInit {
  regionForm: FormGroup;
  provinces: GetProvinceDto[] = [];

  constructor(
    injector: Injector,
    private readonly fb: FormBuilder,
    private readonly regionService: RegionService,
    private readonly provinceService: ProvinceService,
    private readonly dialogRef: MatDialogRef<NewEditRegionComponent>,
    @Inject(MAT_DIALOG_DATA) readonly data: { prefix: NewEditType, region: GetRegionDto }
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.initializeForm();
    this.getProvinces();
  }

  onSubmit = (): void => {
    if (this.regionForm.invalid) return;
    if (this.data.region) {
      this.update();
    } else {
      this.create();
    }
  };

  private create = (): void => {
    const data: CreateRegionDto = Object.assign({} as CreateRegionDto, this.regionForm.value);
    this.regionService.create(data).subscribe({
      next: (result: GetRegionDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_CREATE + 'region.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_CREATE + 'region.', error.message ?? error.error);
      }
    });
  };

  private update = (): void => {
    const data: UpdateRegionDto = Object.assign({} as UpdateRegionDto, this.data.region, this.regionForm.value);
    if (!data.provinceId) {
      this.notify.error(MessagesEnum.FAILED_UPDATE + 'region. Province must be selected.');
      return;
    }
    this.regionService.update(data).subscribe({
      next: (result: GetRegionDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_UPDATE + 'region.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_UPDATE + 'region.', error.message ?? error.error);
      }
    });
  };

  private initializeForm = (): void => {
    this.regionForm = this.fb.group({
      name: ['', [Validators.required]],
      provinceId: ['', [Validators.required]]
    });
    if (this.data.region) {
      this.regionForm.patchValue({
        name: this.data.region.name,
        provinceId: this.data.region.provinceId
      });
    }
  };

  private getProvinces = (): void => {
    this.provinceService.findMany().subscribe({
      next: (results: GetProvinceDto[]): void => {
        this.provinces = results;

      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_GET + 'provinces.', error.message ?? error.error);
      }
    });
  };

  handleClose = (): void => {
    if (this.regionForm.dirty) {
      this.fuseWarnClose().subscribe((response: string) => {
        if (response === 'confirmed') this.dialogRef.close();
      });
    } else {
      this.dialogRef.close();
    }
  };
}
