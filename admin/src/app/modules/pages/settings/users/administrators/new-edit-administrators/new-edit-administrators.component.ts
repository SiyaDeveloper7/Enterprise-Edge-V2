import { HttpErrorResponse } from '@angular/common/http';
import { Component, Inject, Injector, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CreateUserDto, GetRoleDto, GetUserDto, RoleService, UpdateUserDto, UserService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { NewEditType } from '@shared/models/new-edit-type.enum';

@Component({
  selector: 'app-new-edit-administrators',
  templateUrl: './new-edit-administrators.component.html',
  styleUrls: ['./new-edit-administrators.component.scss']
})
export class NewEditAdministratorsComponent extends AppBaseComponent implements OnInit {

  userForm: FormGroup;
  roles: GetRoleDto[] = [];

  constructor(
    injector: Injector,
    private readonly fb: FormBuilder,
    private readonly userService: UserService,
    private readonly roleService: RoleService,
    private readonly dialogRef: MatDialogRef<NewEditAdministratorsComponent>,
    @Inject(MAT_DIALOG_DATA) readonly data: { prefix: NewEditType, user: GetUserDto }
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.initializeForm();
    this.getRoles();
  }

  onSubmit = (): void => {
    if (this.userForm.invalid) return;

    // const formValue = this.userForm.value;

    // // Ensure `userData` is typed as `CreateUserDto` when creating a new user
    // const userData: CreateUserDto | UpdateUserDto = {
    //   firstName: formValue.firstName,
    //   lastName: formValue.lastName,
    //   emailAddress: formValue.emailAddress,
    //   roleId: formValue.roleId,
    //   password: formValue.password
    // };

    // if (this.data.prefix === NewEditType.EDIT) {
    //   // When editing, add the `id` and cast it to `UpdateUserDto`
    //   (userData as UpdateUserDto).id = this.data.user.id;
    //   this.update(userData as UpdateUserDto); 
    // } else {
    //   // When creating, ensure it's passed as `CreateUserDto`
    //   this.create(userData as CreateUserDto); 
    // }
  };

  private create = (user: CreateUserDto): void => {
    this.userService.create(user).subscribe({
      next: (result: GetUserDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_CREATE + 'user.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_CREATE + 'user.', error.message ?? error.error);
      }
    });
  };

  private update = (user: UpdateUserDto): void => {
    this.userService.update(user).subscribe({
      next: (result: GetUserDto): void => {
        this.notify.success(MessagesEnum.SUCCESSFUL_UPDATE + 'user.');
        this.dialogRef.close(result);
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_UPDATE + 'user.', error.message ?? error.error);
      }
    });
  };

  private initializeForm = (): void => {
    this.userForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      emailAddress: ['', [Validators.required, Validators.email]],
      roleId: [null, [Validators.required]]
    });

    if (this.data.user) {
      this.userForm.patchValue({
        firstName: this.data.user.firstName,
        lastName: this.data.user.lastName,
        emailAddress: this.data.user.emailAddress,
        roleId: this.data.user.roleId
      });
      this.userForm.get('password')?.clearValidators();
      this.userForm.get('password')?.updateValueAndValidity();
    }
  };

  private getRoles = (): void => {
    this.roleService.findMany().subscribe({
      next: (results: GetRoleDto[]): void => {
        this.roles = results;
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_GET + 'roles.', error.message ?? error.error);
      }
    });
  };

  handleClose = (): void => {
    if (this.userForm.dirty) {
      this.fuseWarnClose().subscribe((response: string) => {
        if (response === 'confirmed') this.dialogRef.close();
      });
    } else {
      this.dialogRef.close();
    }
  };
}
