import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-declaration',
  templateUrl: './declaration.component.html',
  styleUrls: ['./declaration.component.scss']
})
export class DeclarationComponent implements OnInit {
@Input() fullName: string;
@Input()  declarationForm: FormGroup;
@Output() emitDeclarationForm = new EventEmitter<FormGroup>();

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(){
    this.declarationForm = this.fb.group({
      declarationSigned:  [, Validators.required],
    });
    this.emitDeclarationForm.emit(this.declarationForm);
  }

}
