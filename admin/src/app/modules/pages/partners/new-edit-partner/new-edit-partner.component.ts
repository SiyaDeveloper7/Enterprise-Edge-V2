import { HttpErrorResponse } from '@angular/common/http';
import { Component, Inject, Injector, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { PartnerService, GetPartnerDto, CreatePartnerDto, UpdatePartnerDto, GetProvinceDto } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { NewEditType } from '@shared/models/new-edit-type.enum';

@Component({
  selector: 'app-new-edit-partner',
  templateUrl: './new-edit-partner.component.html',
  styleUrls: ['./new-edit-partner.component.scss']
})
export class NewEditPartnerComponent extends AppBaseComponent implements OnInit {
  partnerForm: FormGroup;
  imagePreviewUrl: string | null = null;

  constructor(
    injector: Injector,
    private readonly fb: FormBuilder,
    private readonly partnerService: PartnerService,
    private readonly dialogRef: MatDialogRef<NewEditPartnerComponent>,
    @Inject(MAT_DIALOG_DATA) readonly data: { prefix: NewEditType, partner: GetPartnerDto }
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  onSubmit = (): void => {
    if (this.partnerForm.invalid) return;
    if (this.data.partner) {
      this.update();
    } else {
      this.create();
    }
  };

  private create = (): void => {
    const data: CreatePartnerDto = Object.assign({} as CreatePartnerDto, this.partnerForm.value);
    this.partnerService.create(data).subscribe({
      next: (result: GetPartnerDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_CREATE + 'partner.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_CREATE + 'partner.', error.message ?? error.error);
      }
    });
  };

  private update = (): void => {
    const data: UpdatePartnerDto = Object.assign({} as UpdatePartnerDto, this.data.partner, this.partnerForm.value);
    this.partnerService.update(data).subscribe({
      next: (result: GetPartnerDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_UPDATE + 'partner.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_UPDATE + 'partner.', error.message ?? error.error);
      }
    });
  };

  private initializeForm = (): void => {
    this.partnerForm = this.fb.group({
      name: ['', [Validators.required]],
      description: ['', []],
      imageUrl: ['', []],
    });
    if (this.data.partner) {
      this.partnerForm.patchValue({
        name: this.data.partner.name,
        description: this.data.partner.description,
        imageUrl: this.data.partner.imageUrl,
      });
       this.imagePreviewUrl = this.data.partner.imageUrl ?? null;
    }
  };

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

    const file: File = input.files[0];
    const reader: FileReader = new FileReader();

    reader.onload = () => {
      const base64 = reader.result as string;
      this.partnerForm.patchValue({ imageUrl: base64 });
      this.imagePreviewUrl = base64;
    };

    reader.readAsDataURL(file);
  }

  handleClose = (): void => {
    if (this.partnerForm.dirty) {
      this.fuseWarnClose().subscribe((response: string) => {
        if (response === 'confirmed') this.dialogRef.close();
      });
    } else {
      this.dialogRef.close();
    }
  };
}
