import { HttpErrorResponse } from '@angular/common/http';
import { Component, Inject, Injector, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {
  GetVotingDistrictDto,
  GetWardDto,
  UpdateVotingDistrictDto,
  VotingDistrictService,
  WardService
} from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { NewEditType } from '@shared/models/new-edit-type.enum';

@Component({
  selector: 'app-new-edit-voting-district',
  templateUrl: './new-edit-voting-district.component.html',
  styleUrls: ['./new-edit-voting-district.component.scss']
})
export class NewEditVotingDistrictComponent extends AppBaseComponent implements OnInit {
  votingdistrictForm: FormGroup;
  ward: GetWardDto[] = [];

  constructor(
    injector: Injector,
    private readonly fb: FormBuilder,
    private readonly votingdistrictService: VotingDistrictService,
    private readonly wardService: WardService,
    private readonly dialogRef: MatDialogRef<NewEditVotingDistrictComponent>,
    @Inject(MAT_DIALOG_DATA) readonly data: { prefix: NewEditType, votingdistrict: GetVotingDistrictDto }
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.initializeForm();
    this.getWards();
  }

  onSubmit = (): void => {
    if (this.votingdistrictForm.invalid) return;
    this.data.votingdistrict ? this.update() : this.create();
  };

  private create = (): void => {
    const formValue = this.votingdistrictForm.value;
    if (!formValue.wardId || formValue.wardId.length === 0) {
      this.notify.error(MessagesEnum.FAILED_CREATE + 'votingdistrict. At least one ward must be selected.');
      return;
    }

    const data: GetVotingDistrictDto = { ...formValue };
    this.votingdistrictService.createVotingDistrict(data).subscribe({
      next: (result: GetVotingDistrictDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_CREATE + 'votingdistrict.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_CREATE + 'votingdistrict.', error.message ?? error.error);
      }
    });
  };

  private update = (): void => {
    const formValue = this.votingdistrictForm.value;
    if (!formValue.wardId || formValue.wardId.length === 0) {
      this.notify.error(MessagesEnum.FAILED_UPDATE + 'votingdistrict. At least one ward must be selected.');
      return;
    }

    const data: UpdateVotingDistrictDto = {
      ...this.data.votingdistrict,
      ...formValue
    };

    this.votingdistrictService.updateVotingDistrict(data).subscribe({
      next: (result: GetVotingDistrictDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_UPDATE + 'votingdistrict.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_UPDATE + 'votingdistrict.', error.message ?? error.error);
      }
    });
  };

  private initializeForm = (): void => {
    this.votingdistrictForm = this.fb.group({
      name: ['', [Validators.required]],
      code: ['', [Validators.required]],
      wardId: [[], [Validators.required]],
    });

    if (this.data.votingdistrict) {
      this.votingdistrictForm.patchValue({
        name: this.data.votingdistrict.name,
        code: this.data.votingdistrict.code,
        wardId: this.data.votingdistrict.wardId,
      });
    }
  };

  handleClose = (): void => {
    if (this.votingdistrictForm.dirty) {
      this.fuseWarnClose().subscribe((response: string) => {
        if (response === 'confirmed') this.dialogRef.close();
      });
    } else this.dialogRef.close();
  };

  private getWards = (): void => {
    this.wardService.findManyWard().subscribe({
      next: (results: GetWardDto[]): void => {
        this.ward = results;
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_GET + 'wards.', error.message ?? error.error);
      }
    });
  };
}
