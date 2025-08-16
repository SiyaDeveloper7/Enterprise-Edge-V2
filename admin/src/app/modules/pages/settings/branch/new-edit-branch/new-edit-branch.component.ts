import { Component, Inject, Injector, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BranchService, CreateBranchDto, GetBranchDto, GetProvinceDto, ProvinceService, UpdateBranchDto } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { NewEditType } from '@shared/models/new-edit-type.enum';

@Component({
  selector: 'app-new-edit-branch',
  templateUrl: './new-edit-branch.component.html',
  styleUrls: ['./new-edit-branch.component.scss']
})
export class NewEditBranchComponent extends AppBaseComponent implements OnInit {
  titlePrefix: string = 'New ';
  branchForm: FormGroup;
  provinces: GetProvinceDto[];

  constructor(
      injector: Injector,
      private fb: FormBuilder,
      private dialogRef: MatDialogRef<NewEditBranchComponent>,
      @Inject(MAT_DIALOG_DATA) public data: { type: NewEditType; branch: GetBranchDto },
      private branchService: BranchService,
      private provinceService: ProvinceService,

  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.initializeForm();
  }
  private initializeForm = (): void => {
    this.branchForm = this.fb.group({   
      name: ['', Validators.required],
    });

    if (this.data.type === NewEditType.EDIT) {
      this.patchForm();
    }
  }

  save(): void {
    if (this.data.type === NewEditType.EDIT) {
      this.editBranch();
    } else {
      this.saveBranch();
    }
  }

  private saveBranch = (): void => {
      const input: CreateBranchDto = Object.assign({}, this.branchForm.value);
      this.branchService.create(input).subscribe({
        next: (res: GetBranchDto): void => {
          this.dialogRef.close(res);
          this.notify.success('Branch Created successfully.');
        },
        error: (error: any): void => {
          this.notify.error('Failed to Create Branch.'+error?.error?.message,'Error');
        },
      }) 
  };

  private editBranch = (): void => {
      const input: UpdateBranchDto = Object.assign({},this.data.branch, this.branchForm.value);
      this.branchService.update(input).subscribe({
        next: (res: GetBranchDto): void => {
          this.dialogRef.close(res);
          this.notify.success('Branch Updated successfully');
        },
        error: (e): void => {
          this.notify.error('Failed to Update Branch', e.message);
        },
      });
  }

  private patchForm = (): void => {
    this.branchForm.patchValue(this.data.branch);
    this.titlePrefix = 'Edit ';
  }


}
