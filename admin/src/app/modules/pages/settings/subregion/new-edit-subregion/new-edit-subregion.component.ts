import { HttpErrorResponse } from '@angular/common/http';
import { Component, Inject, Injector, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CreateSubregionDto, GetRegionDto, GetSubregionDto, RegionService, SubregionService, UpdateSubregionDto } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { NewEditType } from '@shared/models/new-edit-type.enum';

@Component({
  selector: 'app-new-edit-subregion',
  templateUrl: './new-edit-subregion.component.html',
  styleUrls: ['./new-edit-subregion.component.scss']
})
export class NewEditSubregionComponent extends AppBaseComponent implements OnInit {
  subregionForm: FormGroup;
  subregions: GetSubregionDto[] = [];
  regions: GetRegionDto[] = [];

  constructor(
    injector: Injector,
    private readonly fb: FormBuilder,
    private readonly subregionService: SubregionService,
    private readonly regionService: RegionService,
    private readonly dialogRef: MatDialogRef<NewEditSubregionComponent>,
    @Inject(MAT_DIALOG_DATA) readonly data: { prefix: NewEditType, subregion: GetSubregionDto }
  ) { super(injector); }

  ngOnInit(): void {
    this.initializeForm();
    this.getRegions();
  }

  onSubmit = (): void => {
    if (this.subregionForm.invalid) return;
    if (this.data.subregion) this.update();
    else this.create();
  };

  private create = (): void => {
    if (this.subregionForm.value.regionId.length === 0) {
      this.notify.error(MessagesEnum.FAILED_CREATE + 'subregion. At least one region must be selected.');
      return;
    }
    const data: CreateSubregionDto = Object.assign({} as CreateSubregionDto, this.data.subregion, this.subregionForm.value);
    this.subregionService.createSubregion(data).subscribe({
      next: (result: GetSubregionDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_CREATE + 'subregion.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_CREATE + 'phase.', error.message ?? error.error);
      }
    });
  };

  private update = (): void => {
    const data: UpdateSubregionDto = Object.assign({} as UpdateSubregionDto, this.data.subregion, this.subregionForm.value);
    if (data.regionId.length === 0) {
      this.notify.error(MessagesEnum.FAILED_UPDATE + 'subregion. At least one region must be selected.');
      return;
    }
    this.subregionService.updateSubregion(data).subscribe({
      next: (result: GetSubregionDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_UPDATE + 'phase.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_UPDATE + 'phase.', error.message ?? error.error);
      }
    });
  };

  private initializeForm = (): void => {
    this.subregionForm = this.fb.group({
      name: ['', [Validators.required]],
      regionId: [[], [Validators.required]],
    });
    if (this.data.subregion) {
      this.subregionForm.patchValue({
        name: this.data.subregion.name,
        regionId: this.data.subregion.regionId,
      });
    }
  }

  handleClose = (): void => {
    if (this.subregionForm.dirty) {
      this.fuseWarnClose().subscribe((response: string) => {
        if (response === 'confirmed') this.dialogRef.close();
      });
    } else this.dialogRef.close();
  };

  private getRegions = (): void => {
    this.regionService.findMany().subscribe({
      next: (results: GetRegionDto[]): void => {
        this.regions = results;
        console.log(results)
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_GET + 'regions.', error.message ?? error.error);
      }
    })
  }
}
