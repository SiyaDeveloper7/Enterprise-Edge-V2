import { Component, Injector, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { GetMemberDto, MemberService, MemberStatus, PaginatedResultOfGetMemberDto } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { PENDING_MEMBERS_DATA_EXPIRY_TIME } from '@shared/constants/cache-expiry-time.constant';
import { CacheDataModel, CacheService } from '@shared/services/cache-service.service';

@Component({
  selector: 'app-pending',
  templateUrl: './pending.component.html',
  styleUrls: ['./pending.component.scss']
})
export class PendingComponent extends AppBaseComponent implements OnInit {
 displayedColumns: string[] = ['photo', 'firstName', 'lastName', 'province', 'region', 'wardNumber', 'created_at', 'actions'];
 membersDatasource: MatTableDataSource<GetMemberDto>;
 members: GetMemberDto[];
 paginatedMembers: GetMemberDto[];

  constructor(
    injector: Injector,
    private memberService: MemberService,
    private cacheService: CacheService<PaginatedResultOfGetMemberDto>,
  ) {
    super(injector);
   }

  ngOnInit(): void {
    this.getMembers();
  }

  private getMembers = (): void => {
    const cacheKey = `${PendingComponent.name}-${MemberStatus.Invalid}-${this.pageIndex}`;
    const cachedData: CacheDataModel<PaginatedResultOfGetMemberDto> = this.cacheService.get(cacheKey);
    if (cachedData) {
      this.membersDatasource = new MatTableDataSource(cachedData.data.items);
      this.totalCount = cachedData.data.totalCount;
    } else {
      this.memberService.findByStatus(MemberStatus.Invalid, this.skipCount, this.pageSize).subscribe({
        next: (result: PaginatedResultOfGetMemberDto) => {
          const filtered = result.items.filter((member: GetMemberDto) => member.status === MemberStatus.Invalid);
          this.membersDatasource = new MatTableDataSource(filtered);
          this.totalCount = filtered.length;
          this.cacheService.set(cacheKey, {
            ...result,
            items: filtered,
            totalCount: filtered.length
          }, PENDING_MEMBERS_DATA_EXPIRY_TIME);
        },
        error: () => {
          this.notify.error('Failed to get members, please refresh the page');
        },
      })
    }
  }

  setPageIndex(index: number): void {
    const prevPage: number = this.pageSize;
    this.pageIndex = index;
    this.skipCount = (this.pageIndex - 1) * prevPage;
    this.getMembers();
  };

  approve(memberId: string) {
    this.fuseConfirmSubmission('You Want To Approve Member?').subscribe({
      next: (res) => {
        if(res !== 'confirmed') {
          return;
        }
        this.memberService.approve(memberId).subscribe({
          next: () => {
            this.notify.success("Member Successfully Approved!", 'Success');
            this.getMembers();
          }
        })
      }
    })
  }
}
