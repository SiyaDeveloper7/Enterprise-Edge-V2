import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-amount',
  templateUrl: './amount.component.html',
  styleUrls: ['./amount.component.scss']
})
export class AmountComponent implements OnInit {
  form = new FormGroup({
    amount: new FormControl(20) 
  });
  constructor( private dialogRef: MatDialogRef<AmountComponent>,) { }

  ngOnInit(): void {
  }

  save(){
    this.dialogRef.close(this.form.value.amount);
  }

}
