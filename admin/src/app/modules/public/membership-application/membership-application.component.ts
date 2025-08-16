import { Component, Injector, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { CreateMemberDto, CreatePaymentDto, GetMemberDto, GetPaymentDto, MemberService, MemberStatus, PayFastPayLoadDto, PaymentService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { error } from 'console';
import { AmountComponent } from './amount/amount.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-membership-application',
  templateUrl: './membership-application.component.html',
  styleUrls: ['./membership-application.component.scss']
})
export class MembershipApplicationComponent extends AppBaseComponent implements OnInit {
  contactDetailsForm: FormGroup;
  declarationForm: FormGroup;
  paymentOrDonationForm: FormGroup;
  personalDetailsForm: FormGroup;
  fullName: string;
  member: GetMemberDto;
  payment: GetPaymentDto;
  payOnline:boolean = false;
  amount:number=0;
  constructor(  
    injector: Injector,
    private memberService: MemberService,
    private paymentService: PaymentService,
    private dialog: MatDialog,
    private router: Router
  ) {
    super(injector);
  }

  ngOnInit(): void {
  }

  getAmount() {
    this.dialog.open(AmountComponent, {
      minWidth: '35vw',
    }).afterClosed()
    .subscribe((res) => {
      if (res) {
        this.amount = res;
        this.payOnline  = true;
        this.save();
      }
    });
  }

  onEmitPersonalDetailsForm(form: FormGroup){
    this.personalDetailsForm = form;
    this.fullName = form.get("firstName").value +" "+ form.get("lastName").value;
  }

  onEmitPaymentOrDonationForm(form: FormGroup){
    this.paymentOrDonationForm = form;
  }

  onEmitContactDetailsForm(form: FormGroup){
    this.contactDetailsForm = form;
  }

  onEmitDeclarationForm(form: FormGroup){
    this.declarationForm= form;
  }

  onPayOnline(input:boolean){
    this.getAmount();
  }

  doRedirect = async (): Promise<void> => {
    const input:PayFastPayLoadDto ={
      m_payment_id: this.payment.id,
      amount: this.payment.amount,
      item_name: this.payment.item,
      name_last:this.personalDetailsForm.get("lastName").value ,
      name_first:this.personalDetailsForm.get("firstName").value,
      email_address: this.payment.emailAddress
    }
    
    this.paymentService.initiatePayFastPayment(input).subscribe({
        next:(res: any)=>{
            window.location.href = res.url;
        },
        error:(error)=>{
            this.notify.error("Error generating payment...");
            this.paymentService._delete(this.payment.id);
        }
    })
};

  save(){
    const input: CreateMemberDto = Object.assign({}, this.personalDetailsForm?.value,this.contactDetailsForm?.value,this.paymentOrDonationForm?.value);
    input.status = MemberStatus.Invalid;
    this.memberService.create(input).subscribe({
      next:(value: GetMemberDto)=> {
        this.member = value;
        if(this.payOnline){
         this.createPayment( value)
        }
        else{
          this.notify.success("Membership successfully created!")
          this.router.navigate(['/complete-pages']);
        }
      },
      error:(err)=> {
        this.notify.error("Could not create membership")
      }
    })
  }

  createPayment(member:GetMemberDto){

    const input: CreatePaymentDto={
      amount: this.amount,
      item: 'IFP Membership',
      memberId: member.id,
      status: 'Invalid',
      emailAddress: member.emailAddress
    }

    this.paymentService.create(input).subscribe({
      next:(value: GetPaymentDto)=> {
        console.log(value)
        this.payment =value;
        this.doRedirect();
      },
      error:(err)=> {
        console.log(err)
      },
    })
  }
}
