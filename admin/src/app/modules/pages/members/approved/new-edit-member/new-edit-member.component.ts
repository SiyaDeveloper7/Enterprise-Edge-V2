import { Component, Injector, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { CreateMemberDto, MemberService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';

@Component({
  selector: 'app-new-edit-member',
  templateUrl: './new-edit-member.component.html',
  styleUrls: ['./new-edit-member.component.scss']
})
export class NewEditMemberComponent extends AppBaseComponent implements OnInit {

  titlePrefix: string = 'New ';
  personalDetails: any;
  contactDetails: any;

  constructor(
    injector: Injector,
    private memberService: MemberService,
    private dialogRef: MatDialogRef<NewEditMemberComponent>,
  ) {
    super(injector);
   }

  ngOnInit(): void {}

  onPersonalDetailsEmit(event: any) {
    this.personalDetails = event;
  }

  onContactDetailsEmit(event: any) {
    this.contactDetails = event;
  }

  saveMember() {
      const input: CreateMemberDto = Object.assign({}, this.personalDetails, this.contactDetails);
      input.status = 'Valid';
      this.memberService.create(input).subscribe({
        next: (res) => {
          this.notify.success('Member added successfully', 'Success');
          this.dialogRef.close(res);
        },
        error: () => {
          this.notify.error('An Error Occurred, Please try again...', 'Error');
        },
      });
  }
}
