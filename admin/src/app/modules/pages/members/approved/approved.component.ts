import { Component, Injector, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { GetMemberDto, MemberService, MemberStatus, PaginatedResultOfGetMemberDto } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { NewEditMemberComponent } from './new-edit-member/new-edit-member.component';
import { NewEditType } from '@shared/models/new-edit-type.enum';
import { InviteMemberComponent } from './invite-member/invite-member.component';
import { CacheDataModel, CacheService } from '@shared/services/cache-service.service';
import { APPROVED_MEMBERS_DATA_EXPIRY_TIME } from '@shared/constants/cache-expiry-time.constant';

@Component({
  selector: 'app-approved',
  templateUrl: './approved.component.html',
  styleUrls: ['./approved.component.scss']
})
export class ApprovedComponent extends AppBaseComponent implements OnInit {

  displayedColumns: string[] = ['photo', 'firstName', 'lastName', 'province', 'region', 'wardNumber', 'created_at', 'actions'];
  members: GetMemberDto[];
  paginatedMembers: GetMemberDto[];
  membersDatasource: MatTableDataSource<GetMemberDto>;

  constructor(
    injector: Injector,
    private memberService: MemberService,
    private dialog: MatDialog,
    private cacheService: CacheService<PaginatedResultOfGetMemberDto>,
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.getMembers();
  }

  newEditMember(member?: GetMemberDto) {
    this.cacheService.clear();
    this.dialog.open(NewEditMemberComponent, {
      minWidth: '80vw',
      data: {
        type: member ? NewEditType.EDIT : NewEditType.NEW,
        member: member ? member : null,
      }
    }).afterClosed()
      .subscribe((result) => {
        if (result) {
          if (member) {
            const idx: number = this.paginatedMembers.findIndex((x: GetMemberDto): boolean => x.id === member.id);
            if (idx >= 0) {
              const tempData: GetMemberDto[] = this.membersDatasource.data;
              tempData[idx] = result;
              this.membersDatasource = new MatTableDataSource<GetMemberDto>(tempData);
            }
          } else {
            const tempData: GetMemberDto[] = this.membersDatasource.data;
            tempData.unshift(result);
            this.membersDatasource = new MatTableDataSource<GetMemberDto>(tempData);
          }
        }
      });
  }

  inviteMember() {
    this.dialog.open(InviteMemberComponent, {
      minWidth: '35vw',
    }).afterClosed()
      .subscribe((res) => {
      });
  }

  setPageIndex(index: number): void {
    const prevPage: number = this.pageSize;
    this.pageIndex = index;
    this.skipCount = (this.pageIndex - 1) * prevPage;
    this.getMembers();
  };

  issueVirtualCard(memberId: string) {
    this.memberService.issueVirtualCard(memberId).subscribe({
      next: () => {
        this.notify.success('Virtual Card Issued and Sent via Email to the member!', "Success");
      },
      error: () => {
        this.notify.error('Could Not Issue Virtual Card, please try again', "Error");
      }
    })
  }

  private getMembers = (): void => {
    const cacheKey = `${ApprovedComponent.name}-${MemberStatus.Valid}-${this.pageIndex}`;
    const cachedData: CacheDataModel<PaginatedResultOfGetMemberDto> = this.cacheService.get(cacheKey);
    if (cachedData) {
      this.membersDatasource = new MatTableDataSource(cachedData.data.items);
      this.totalCount = cachedData.data.totalCount;
    } else {
      this.memberService.findByStatus(MemberStatus.Valid, this.skipCount, this.pageSize).subscribe({
        next: (result: PaginatedResultOfGetMemberDto) => {
          this.cacheService.set(cacheKey, result, APPROVED_MEMBERS_DATA_EXPIRY_TIME);
          this.membersDatasource = new MatTableDataSource(result.items);
          this.totalCount = result.totalCount;
        },
        error: () => {
          this.notify.error('Failed to get members, please refresh the page');
        },
      })
    }
  }
}
