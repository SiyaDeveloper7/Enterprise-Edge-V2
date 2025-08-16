import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmploymentStatus } from '@shared/enums/employment-status.enum';
import { Language } from '@shared/enums/language.enum';
import { Title } from '@shared/enums/title.enum';
import { Gender } from '@shared/models/gender.enum';
import { Race } from '@shared/models/race.enum';

@Component({
  selector: 'app-personal-details',
  templateUrl: './personal-details.component.html',
  styleUrls: ['./personal-details.component.scss']
})
export class PersonalDetailsComponent implements OnInit {
  @Input() personalDetailsForm: FormGroup;
  @Output() emitPersonalDetailsForm = new EventEmitter<FormGroup>();

  namePattern = /^(([A-Za-z]+[\-']?)*([A-Za-z]+)?\s?)+([A-Za-z]+[\-']?)*([A-Za-z]+)?$/;
  IdPattern = '(?<Year>[0-9][0-9])(?<Month>([0][1-9])|([1][0-2]))(?<Day>([0-2][0-9])|([3][0-1]))(?<Gender>[0-9])(?<Series>[0-9]{3})(?<Citizenship>[0-9])(?<Uniform>[0-9])(?<Control>[0-9])';

  genderOptions = Object.values(Gender).map((value: string) => value);
  raceOptions = Object.values(Race).map((value: string) => value);
  languageOptions: string[] = Object.values(Language).map((value: string) => value);
  titleOptions: string[] = Object.values(Title).map((value: string) => value);
  employmentStatus: string[] = Object.values(EmploymentStatus).map((value: string) => value);

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initializeForm();
  
    this.personalDetailsForm.get('idNumber')?.valueChanges.subscribe((rawId: string) => {
      const id = rawId.replace(/\D/g, '');
  
      if (id && id.length === 13) {
        const dobPart = id.substring(0, 6);
        const genderCode = parseInt(id.substring(6, 10), 10);
        const citizenshipCode = id.charAt(10);
  
        const yearPrefix = parseInt(dobPart.substring(0, 2), 10) >= 50 ? '19' : '20';
        const year = yearPrefix + dobPart.substring(0, 2);
        const month = dobPart.substring(2, 4);
        const day = dobPart.substring(4, 6);
        const dateOfBirth = `${year}-${month}-${day}`;
  
        const gender = genderCode >= 5000 ? 'Male' : 'Female';
        const nationality = citizenshipCode === '0' ? 'South African' : 'Non-Citizen';
  
        this.personalDetailsForm.patchValue({
          gender,
          nationality,
          dateOfBirth
        }, { emitEvent: false });
  
        // this.personalDetailsForm.get('gender')?.disable();
        // this.personalDetailsForm.get('nationality')?.disable();
        // this.personalDetailsForm.get('dateOfBirth')?.disable();
      } else {
        this.personalDetailsForm.get('gender')?.reset();
        this.personalDetailsForm.get('nationality')?.reset();
        this.personalDetailsForm.get('dateOfBirth')?.reset();
  
        this.personalDetailsForm.get('gender')?.enable();
        this.personalDetailsForm.get('nationality')?.enable();
        this.personalDetailsForm.get('dateOfBirth')?.enable();
      }
    });
  
    this.personalDetailsForm.valueChanges.subscribe(() => this.emit());
  }

  initializeForm(): void {
    this.personalDetailsForm = this.fb.group({
      title: ['', Validators.required],
      gender: ['', Validators.required],
      firstName: ['', [Validators.required, Validators.pattern(this.namePattern)]],
      lastName: ['', [Validators.required, Validators.pattern(this.namePattern)]],
      language: ['', Validators.required],
      race: ['', Validators.required],
      nationality: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      idNumber: ['', [Validators.required, Validators.pattern(/^\d{13}$/)]],
      disability: ['', Validators.required],
      photoBase64: [null, Validators.required],
    });

    this.emit();
  }

  get form() {
    return this.personalDetailsForm.controls;
  }

  onPhotoSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      this.personalDetailsForm.get('photoBase64')?.setValue(base64);
    };
    if (file) {
      reader.readAsDataURL(file);
    }
  }

  emit(): void {
    this.emitPersonalDetailsForm.emit(this.personalDetailsForm);
  }
}
