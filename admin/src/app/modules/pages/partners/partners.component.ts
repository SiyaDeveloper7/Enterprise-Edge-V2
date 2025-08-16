import { HttpErrorResponse } from '@angular/common/http';
import { Component, Injector, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { GetPartnerDto, PartnerService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { NewEditType } from '@shared/models/new-edit-type.enum';
import { NewEditPartnerComponent } from './new-edit-partner/new-edit-partner.component';

@Component({
  selector: 'app-partners',
  templateUrl: './partners.component.html',
  styleUrls: ['./partners.component.scss']
})
export class PartnersComponent extends AppBaseComponent implements OnInit {
  partners: GetPartnerDto[] = [];
  searchKey: string = '';
  pageSize = 10;
  pageIndex = 1;
  total = 0;
  pagedPartners: GetPartnerDto[] = [];

  constructor(
    injector: Injector,
    private readonly dialog: MatDialog,
    private readonly router: Router,
    private readonly partnerService: PartnerService
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.getPartners();
  }

  newEditPartner = (existingPartner?: GetPartnerDto): void => {
    this.dialog.open(NewEditPartnerComponent, {
      minWidth: '60vw',
      disableClose: true,
      data: {
        prefix: existingPartner ? NewEditType.EDIT : NewEditType.NEW,
        partner: existingPartner
      }
    }).afterClosed()
     //TODO: add type
      .subscribe((result: any) => {
        if (!result) return;
         //TODO: add type
        const updated = this.partners.filter(p => p.id !== result.id);
        updated.unshift(result);
        this.partners = updated;
        this.total = this.partners.length;
        this.updatePagedData();
      });
  };

  handleView = (partner: GetPartnerDto): Promise<boolean> => this.router.navigate([]);

  handleDelete = (partner: GetPartnerDto): void => {
    this.fuseWarnDelete(partner.name).subscribe((response: string) => {
      if (response !== 'confirmed') return;
      this.partnerService._delete(partner.id).subscribe({
        next: (result: GetPartnerDto): void => {
          this.partners = this.partners.filter(p => p.id !== partner.id);
          this.updatePagedData();
          this.notify.success(MessagesEnum.SUCCESSFUL_DELETE + 'partner');
        },
        error: (error: HttpErrorResponse): void => {
          this.notify.error(MessagesEnum.FAILED_DELETE + 'partner.', error.message ?? error.error);
        }
      });
    });
  };

  private getPartners(): void {
    this.partnerService.findMany().subscribe({
      next: (results: GetPartnerDto[]): void => {
        this.partners = results;
        this.total = results.length;
        this.updatePagedData();
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_GET + 'partner.', error.message ?? error.error);
      }
    });
  }

  setPageIndex = (index: number): void => {
    this.pageIndex = index;
    this.updatePagedData();
  };

  private updatePagedData = (): void => {
    const start = (this.pageIndex - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.pagedPartners = this.partners.slice(start, end);
  };
}
