import { Component, Inject, Injector, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CreateEserviceDto, EserviceService, EserviceTypeService, GetEserviceDto, GetEserviceTypeDto, GetPartnerDto, PartnerService, UpdateEserviceDto } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { NewEditType } from '@shared/models/new-edit-type.enum';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-new-edit-e-service',
  templateUrl: './new-edit-e-service.component.html',
  styleUrls: ['./new-edit-e-service.component.scss'],
})
export class NewEditEServiceComponent extends AppBaseComponent implements OnInit {
  eServiceForm: FormGroup;
  partners: GetPartnerDto[] = [];
  eServiceTypes: GetEserviceTypeDto[] = [];

  constructor(
    injector: Injector,
    private readonly fb: FormBuilder,
    private readonly eserviceService: EserviceService,
    private readonly partnerService: PartnerService,
    private eserviceTypeService: EserviceTypeService,
    private readonly dialogRef: MatDialogRef<NewEditEServiceComponent>,
    @Inject(MAT_DIALOG_DATA) readonly data: { prefix: NewEditType, eService: GetEserviceDto }
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.initializeForm();
    this.getPartners();
    this.getEServiceTypes();
  }

  onSubmit = (): void => {
    if (this.eServiceForm.invalid) return;
    if (this.data.eService) {
      this.update();
    } else {
      this.create();
    }
  };

  get benefits(): FormArray {
    return this.eServiceForm.get('benefits') as FormArray;
  }

  addBenefit(): void {
    this.benefits.push(this.fb.group({ name: ['', Validators.required] }));
  }

  removeBenefit(index: number): void {
    this.benefits.removeAt(index);
  }


  private create = (): void => {
    const data: CreateEserviceDto = Object.assign({} as CreateEserviceDto, this.eServiceForm.value);
    this.eserviceService.create(data).subscribe({
      next: (result: GetEserviceDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_CREATE + 'eservice.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_CREATE + 'eservice.', error.message ?? error.error);
      }
    });
  };

  private update = (): void => {
    const data: UpdateEserviceDto = Object.assign({} as UpdateEserviceDto, this.data.eService, this.eServiceForm.value);
    delete (data as any).partner;
    delete (data as any).eserviceType;
    this.eserviceService.update(data).subscribe({
      next: (result: GetEserviceDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_UPDATE + 'eservice.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_UPDATE + 'eservice.', error.message ?? error.error);
      }
    });
  };

  private initializeForm = (): void => {
    this.eServiceForm = this.fb.group({
      name: ['', [Validators.required]],
      partnerId: ['', [Validators.required]],
      eserviceTypeId: ['', [Validators.required]],
      description: ['', []],
      websiteUrl: ['', [Validators.required]],
      price: ['', [Validators.required]],
      benefits: this.fb.array([])
    });
    if (this.data.eService) {
      this.eServiceForm.patchValue({
        name: this.data.eService.name,
        description: this.data.eService.description,
        partnerId: this.data.eService.partnerId,
        eserviceTypeId: this.data.eService.eserviceTypeId,
        websiteUrl: this.data.eService.websiteUrl,
        price: this.data.eService.price
      });
      if (this.data.eService.benefits?.length) {
        this.data.eService.benefits.forEach(benefit =>
          this.benefits.push(this.fb.group({ name: [benefit.name, Validators.required] }))
        );
      }
    }
  };

  private getPartners(): void {
    this.partnerService.findMany().subscribe({
      next: (results: GetPartnerDto[]): void => {
        this.partners = results;
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_GET + 'partner.', error.message ?? error.error);
      }
    });
  }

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

  handleClose = (): void => {
    if (this.eServiceForm.dirty) {
      this.fuseWarnClose().subscribe((response: string) => {
        if (response === 'confirmed') this.dialogRef.close();
      });
    } else {
      this.dialogRef.close();
    }
  };
}
