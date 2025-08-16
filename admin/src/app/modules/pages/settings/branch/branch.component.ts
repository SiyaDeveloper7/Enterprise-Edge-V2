import { Component, Injector, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { NewEditBranchComponent } from './new-edit-branch/new-edit-branch.component';
import { NewEditType } from '@shared/models/new-edit-type.enum';
import { BranchService, GetBranchDto } from '@openapi/index';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-grade',
  templateUrl: './branch.component.html',
  styleUrls: ['./branch.component.scss']
})
export class BranchComponent extends AppBaseComponent implements OnInit {
  displayedColumns: string[] = ['name', 'actions'];
  search: FormControl<string> = new FormControl('', []);
  gradesDataSource: MatTableDataSource<GetBranchDto> = new MatTableDataSource([]);
  branches: GetBranchDto[] = [];
  paginatedGrades: GetBranchDto[] = [];
  constructor(
    injector: Injector,
    private branchService: BranchService,
    private dialog: MatDialog,
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.getBranches();
  }
  getBranches() {
    //TODO: Paginate from API
    this.branchService.findMany().subscribe({
      next: (res: GetBranchDto[]) => {
        this.gradesDataSource = new MatTableDataSource(res);
        this.paginatedGrades =
          res.length > this.pageSize ? res.slice(0, this.pageSize) : res;
        this.totalCount = res.length;
      },
      error: (error: any) => {
        this.notify.error(MessagesEnum.FAILED_GET + 'branches', 'Error');
      },
    });

  }

  newEditBranch = (branch?: GetBranchDto): void => {
    this.dialog
      .open(NewEditBranchComponent, {
        minWidth: '40vw',
        data: {
          type: branch ? NewEditType.EDIT : NewEditType.NEW,
          branch: branch ? branch : null,
        },
      })
      .afterClosed()
      .subscribe((result: GetBranchDto): void => {
        if (result) {
          this.getBranches(); //LOL
          // const idx: number = this.paginatedGrades.findIndex((grade: GetGradeDto) => grade.id === result.id);
          // if (idx >= 0) {
          //   this.paginatedGrades[idx] = result;
          //   this.gradesDataSource = new MatTableDataSource<GetGradeDto>(this.paginatedGrades);
          // } else {
          //   this.paginatedGrades.unshift(result);
          //   this.gradesDataSource = new MatTableDataSource<GetGradeDto>(this.paginatedGrades);
          // }
        }
      });

  }

  delete = (id: string): void => {
    this.branchService._delete(id).subscribe({
      next: (): void => {
        // Remove deleted branch from local data (if you have a local list like this.branches)
        // this.branches = this.branches.filter(branch => branch.id !== id);
  
        // Or reload full list if you prefer re-fetching from backend
        this.getBranches();
  
        this.notify.success(MessagesEnum.SUCCESSFUL_DELETE + 'branch');
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_DELETE + 'branch.', error.message ?? error.error);
      }
    });
  };

  promptDelete = (id: string): void => {
    this.fuseWarnDelete('this grade')
      .subscribe((response: any): void => {
        if (response !== 'confirmed') return;
        this.delete(id);
      });
  };



  setPageIndex = (index: number): void => {
    const pageSize: number = this.pageSize;
    const startingIndex: number = pageSize * (index - 1);
    this.branches =
      this.gradesDataSource.data.length - startingIndex >= pageSize
        ? [...this.gradesDataSource.data.slice(startingIndex, startingIndex + pageSize)]
        : [
          ...this.gradesDataSource.data.slice(
            startingIndex,
            this.gradesDataSource.data.length
          ),
        ];
  };

}
