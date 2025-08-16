import { HttpErrorResponse } from '@angular/common/http';
import { Component, Inject, Injector, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {GetProvinceDto, ProvinceService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { NewEditType } from '@shared/models/new-edit-type.enum';

@Component({
  selector: 'app-new-edit-province',
  templateUrl: './new-edit-province.component.html',
  styleUrls: ['./new-edit-province.component.scss']
})
export class NewEditProvinceComponent extends AppBaseComponent implements OnInit {

  provinceForm: FormGroup;
  provinces: GetProvinceDto[] = [];
  importedFileName: string | null = null;
  extractedProvinces: { name: string }[] = [];

  constructor(
    injector: Injector,
    private readonly fb: FormBuilder,
    private readonly provinceService: ProvinceService,
    private readonly dialogRef: MatDialogRef<NewEditProvinceComponent>,
    @Inject(MAT_DIALOG_DATA) readonly data: { prefix: NewEditType, province: any }
  ) { super(injector); }

  ngOnInit(): void {
    this.initializeForm();
    this.loadProvinces();
  }
  onSubmit = (): void => {
    if (this.provinceForm.invalid) return;

    if (this.data.province) {
      
    }
  };

  private initializeForm(): void {
    this.provinceForm = this.fb.group({
      name: ['', Validators.required],
    });
    if (this.data.province) this.provinceForm.patchValue(this.data.province);
  }

  private loadProvinces(): void {
    this.provinceService.findMany().subscribe({
      next: (data: GetProvinceDto[]) => {
        this.provinces = data;
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error('Failed to load existing provinces.', error.message ?? error.error);
      }
    });
  }

  handleClose = (): void => {
    if (this.provinceForm.dirty) {
      this.fuseWarnClose().subscribe((response: string) => {
        if (response === 'confirmed') this.dialogRef.close();
      });
    } else {
      this.dialogRef.close();
    }
  };
}
