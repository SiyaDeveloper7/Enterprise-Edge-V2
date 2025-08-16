import { Component, Injector, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { GetVotingDistrictDto, VotingDistrictService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { NewEditType } from '@shared/models/new-edit-type.enum';
import { NewEditVotingDistrictComponent } from './new-edit-voting-district/new-edit-voting-district.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-voting-district',
  templateUrl: './voting-district.component.html',
  styleUrls: ['./voting-district.component.scss']
})
export class VotingDistrictComponent extends AppBaseComponent implements OnInit {
  displayedColumns: string[] = ['name', 'actions'];
  votingdistricts: GetVotingDistrictDto[] = [];
  searchKey: string = '';
  pageSize = 10;
pageIndex = 1;
total = 0;
pagedVotingDistricts: GetVotingDistrictDto[] = [];

  constructor(
    injector: Injector,
    private readonly dialog: MatDialog,
    private readonly router: Router,
    private readonly votingdistrictsService: VotingDistrictService,
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.getVotingDistricts();
  }

  newEditVotingDistrict = (existing?: GetVotingDistrictDto): void => {
    this.dialog.open(NewEditVotingDistrictComponent, {
      minWidth: '60vw',
      disableClose: true,
      data: {
        prefix: existing ? NewEditType.EDIT : NewEditType.NEW,
        votingdistrict: existing
      }
    }).afterClosed()
      .subscribe((result: GetVotingDistrictDto) => {
        if (!result) return;
        const updated = this.votingdistricts.filter(v => v.id !== result.id);
        this.votingdistricts = [result, ...updated];
      });
  };

  handleView = (votingdistrict: GetVotingDistrictDto): Promise<boolean> =>
    this.router.navigate([]);

  handleDelete = (votingdistrict: GetVotingDistrictDto): void => {
    this.fuseWarnDelete(votingdistrict.name).subscribe((response: string) => {
      if (response !== 'confirmed') return;

      this.votingdistrictsService.deleteVotingDistrict(votingdistrict.id).subscribe({
        next: (): void => {
          this.votingdistricts = this.votingdistricts.filter(v => v.id !== votingdistrict.id);
          this.notify.success(MessagesEnum.SUCCESSFUL_DELETE + 'votingdistrict.');
        },
        error: (error: HttpErrorResponse): void => {
          this.notify.error(MessagesEnum.FAILED_DELETE + 'votingdistrict.', error.message ?? error.error);
        }
      });
    });
  };

  private getVotingDistricts = (): void => {
    this.votingdistrictsService.findManyVotingDistrict().subscribe({
      next: (results: GetVotingDistrictDto[]): void => {
        this.votingdistricts = results;
        this.total = results.length;
        this.updatePagedData();
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_GET + 'votingdistricts.', error.message ?? error.error);
      }
    });
  };

  setPageIndex = (index: number): void => {
    this.pageIndex = index;
    this.updatePagedData();
  };

private updatePagedData = (): void => {
  const start = (this.pageIndex - 1) * this.pageSize;
  const end = start + this.pageSize;
  this.pagedVotingDistricts = this.votingdistricts.slice(start, end);
};
}
