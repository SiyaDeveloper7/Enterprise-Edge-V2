import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-donation-or-payment',
  templateUrl: './donation-or-payment.component.html',
  styleUrls: ['./donation-or-payment.component.scss']
})
export class DonationOrPaymentComponent implements OnInit {
  @Input()  paymentOrDonationForm: FormGroup;
  @Output() emitPaymentOrDonationForm = new EventEmitter<FormGroup>();
  @Output() payOnline = new EventEmitter<boolean>();
  proofOfPayment :File = undefined;
  constructor(private fb: FormBuilder,) { }

  ngOnInit(): void {
    this.initializeForm();
    this.paymentOrDonationForm.valueChanges.subscribe(()=>{
      this.emit();
    })
  }

  initializeForm(){
    this.paymentOrDonationForm = this.fb.group({
      payed:  [ this.proofOfPayment != undefined?"Yes": "No", Validators.required],
    });
    this.emit();
  }

  get form() {
    return this.paymentOrDonationForm.controls;
}

fileUploaded = (event: any): void => {
  if (event.target.files.length === 0) return;
  this.proofOfPayment = event.target.files[0];
};

  emit(){
    this.emitPaymentOrDonationForm.emit(this.paymentOrDonationForm);
  }

  payOnlineClick():void{
    this.emit();
    this.payOnline.emit(true);
  }

}
