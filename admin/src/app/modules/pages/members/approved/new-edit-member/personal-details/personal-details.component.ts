import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Title } from '@shared/enums/title.enum';
import { MAT_DATE_FORMATS } from '@angular/material/core';

export const MY_DATE_FORMATS = {
  parse: {
    dateInput: 'DD/MM/yyyy',
  },
  display: {
    dateInput: 'DD/MM/yyyy',
  },
};

@Component({
  selector: 'app-personal-details',
  templateUrl: './personal-details.component.html',
  styleUrls: ['./personal-details.component.scss'],
  providers: [
    { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS }
  ]
})
export class PersonalDetailsComponent implements OnInit {

  @Output() personalDetails = new EventEmitter<any>();
  personalDetailsForm: FormGroup;
  employmentStatuses: string[] = ['Employed', 'Unemployed', 'Self Employed'];
  races: string[] = ['Black', 'White', 'Coloured', 'Indian', 'Asian', 'Other'];
  genders: string[] = ['Male', 'Female'];
  languages: string[] = ['Afrikaans', 'English', 'IsiNdebele', 'Sesotho', 'South African Sign Language', 'Swati', 'Xitsonga', 'Setswana', 'Tshivenda', 'IsiXhosa', 'IsiZulu', 'Other'];
  disabilityOptions: string[] = ['Yes', 'No'];
  feePayedOptions: string[] = ['Yes', 'No'];
  titles: string[] = ['Yes', 'No'];
  titleOptions: string[] = Object.values(Title).map((value: string) => value);
  namePattern = /^(([A-Za-z]+[\-']?)*([A-Za-z]+)?\s?)+([A-Za-z]+[\-']?)*([A-Za-z]+)?$/;
  IdPattern = '(?<Year>[0-9][0-9])(?<Month>([0][1-9])|([1][0-2]))(?<Day>([0-2][0-9])|([3][0-1]))(?<Gender>[0-9])(?<Series>[0-9]{3})(?<Citizenship>[0-9])(?<Uniform>[0-9])(?<Control>[0-9])';

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.initializeForm();
    this.personalDetailsForm.get('idNumber')?.valueChanges.subscribe(idNumber => {
      if (/^\d{13}$/.test(idNumber)) {
        const dob = this.getDateOfBirthFromIdNumber(idNumber);
        const genderCode = parseInt(idNumber.slice(6, 10), 10);
        const citizenshipCode = parseInt(idNumber.charAt(10), 10);

        const gender = genderCode >= 5000 ? 'Male' : 'Female';
        const nationality = citizenshipCode === 0 ? 'South African' : 'Non-South African';

        this.personalDetailsForm.get('dateOfBirth')?.setValue(dob);
        this.personalDetailsForm.get('gender')?.setValue(gender);
        this.personalDetailsForm.get('nationality')?.setValue(nationality);
      } else {
        this.personalDetailsForm.get('dateOfBirth')?.reset();
        this.personalDetailsForm.get('gender')?.reset();
        this.personalDetailsForm.get('nationality')?.reset();
      }
    });

    this.personalDetailsForm.valueChanges.subscribe((res) => {
      if (this.personalDetailsForm.valid) {
        this.emit();
      }
    });

  }

  initializeForm() {
    this.personalDetailsForm = this.formBuilder.group({
      gender: ['', Validators.required],
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      language: ['', Validators.required],
      race: ['', Validators.required],
      nationality: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      idNumber: ['', [Validators.required, Validators.pattern(/^\d{13}$/)]],
      disability: ['', Validators.required],
      title: ['', Validators.required],
      payed: [''],
      photoBase64: [''],
      proofOfPaymentUrl: [''],
    });
  }

  onPhotoSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        this.personalDetailsForm.get('photoBase64')?.setValue(base64);
      };
      reader.readAsDataURL(file);
    }
  }

  onProofSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file && (file.type === 'application/pdf')) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        this.personalDetailsForm.get('proofOfPaymentUrl')?.setValue(base64);
      };
      reader.readAsDataURL(file);
   
    }
  }

  get form() {
    return this.personalDetailsForm.controls;
  }

  emit() {
    const input = { ...this.personalDetailsForm.value };
    this.personalDetails.emit(input);
  }

  getDateOfBirthFromIdNumber(idNumber: string): Date | null {
    if (!/^\d{13}$/.test(idNumber)) return null;

    const year = +idNumber.slice(0, 2);
    const month = +idNumber.slice(2, 4);
    const day = +idNumber.slice(4, 6);
    const fullYear = year >= 0 && year <= 29 ? 2000 + year : 1900 + year;

    try {
      return new Date(fullYear, month - 1, day);
    } catch {
      return null;
    }
  }
}
