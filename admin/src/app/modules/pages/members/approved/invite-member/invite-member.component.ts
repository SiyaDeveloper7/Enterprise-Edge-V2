import { Component, Injector, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { InviteMemberDto, MemberService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';

@Component({
  selector: 'app-invite-member',
  templateUrl: './invite-member.component.html',
  styleUrls: ['./invite-member.component.scss']
})
export class InviteMemberComponent extends AppBaseComponent implements OnInit {

  form = new FormGroup({
    emailAddress: new FormControl('', Validators.required)
  });
  constructor(
    injector: Injector,
    private dialogRef: MatDialogRef<InviteMemberComponent>,
    private memberService: MemberService
  ) {
    super(injector);
  }

  ngOnInit(): void {
  }

  save() {
    if (!this.form.valid) return
    const input:InviteMemberDto = Object.assign(this.form.value)
    this.memberService.inviteMember(input).subscribe({
      next:()=>{
        this.notify.success("Invite sent");
        this.dialogRef.close();
      },
      error:(error)=>{
        this.notify.error("Error sending invite...");
      }
    })
  }
}
