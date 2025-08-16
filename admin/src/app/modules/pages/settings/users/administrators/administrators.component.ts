import { Component, Injector, OnInit } from '@angular/core';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { UserService } from '@openapi/api/user.service';
import { MatTableDataSource } from '@angular/material/table';
import { GetUserDto } from '@openapi/model/getUserDto';
import { PaginatedResultOfGetUserDto } from '@openapi/model/paginatedResultOfGetUserDto';
import { HttpErrorResponse } from '@angular/common/http';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { NewEditType } from '@shared/models/new-edit-type.enum';
import { NewEditAdministratorsComponent } from './new-edit-administrators/new-edit-administrators.component';
import { GetRoleDto } from '@openapi/index';

@Component({
  selector: 'app-administrators',
  templateUrl: './administrators.component.html',
  styleUrls: ['./administrators.component.scss']
})
export class AdministratorsComponent extends AppBaseComponent implements OnInit {
    displayedColumns: string[] = ['firstName', 'lastName', 'emailAddress', 'actions'];
    users: GetUserDto[] = [];
    roles: GetRoleDto[] = [];
  
    constructor(
      injector: Injector,
      private readonly dialog: MatDialog,
      private readonly router: Router,
      private readonly userService: UserService
    ) {
      super(injector);
    }
  
    ngOnInit(): void {
      this.getUsers();
    }
  
    newEditUser = (existingUser?: GetUserDto): void => {
      this.dialog.open(NewEditAdministratorsComponent, {
        minWidth: '60vw',
        disableClose: true,
        data: {
          prefix: existingUser ? NewEditType.EDIT : NewEditType.NEW,
          user: existingUser
        }
      }).afterClosed().subscribe((result: any) => {
        if (!result) return;
        const updated = this.users.filter(u => u.id !== result.id);
        updated.unshift(result);
        this.users = updated;
      });
    };
  
    handleDelete = (user: GetUserDto): void => {
      this.fuseWarnDelete(user.emailAddress).subscribe((response: string) => {
        if (response !== 'confirmed') return;
        this.userService._delete(user.id).subscribe({
          next: (): void => {
            this.users = this.users.filter(u => u.id !== user.id);
            this.notify.success(MessagesEnum.SUCCESSFUL_DELETE + 'user.');
          },
          error: (error: HttpErrorResponse): void => {
            this.notify.error(MessagesEnum.FAILED_DELETE + 'user.', error.message ?? error.error);
          }
        });
      });
    };
  
    private getUsers(): void {
      // this.userService.findMany().subscribe({
      //   next: (results: GetUserDto[]): void => {
      //     this.users = results;
      //   },
      //   error: (error: HttpErrorResponse): void => {
      //     this.notify.error(MessagesEnum.FAILED_GET + 'users.', error.message ?? error.error);
      //   }
      // });
    }

    
  }
