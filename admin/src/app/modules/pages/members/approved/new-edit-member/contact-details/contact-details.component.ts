import { HttpErrorResponse } from '@angular/common/http';
import { Component, EventEmitter, Injector, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GetProvinceDto, GetRegionDto, GetSubregionDto, GetVotingDistrictDto, GetWardDto, ProvinceService, RegionService, SubregionService, VotingDistrictService, WardService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { provincesregions } from '@shared/data/provinces-subregions'; // Import the static provinces-regions data
import { MessagesEnum } from '@shared/enums/messages.enum';

@Component({
  selector: 'app-contact-details',
  templateUrl: './contact-details.component.html',
  styleUrls: ['./contact-details.component.scss']
})
export class ContactDetailsComponent extends AppBaseComponent implements OnInit {

  @Output() contactDetails = new EventEmitter<any>();
  contactDetailsForm: FormGroup;
  provinces: GetProvinceDto[] = []; 
  regions: GetRegionDto[] = []; 
  subregions: GetSubregionDto[] = [];
  votingDistricts: GetVotingDistrictDto[] = [];
  wards: GetWardDto[] = [];

  constructor(
    injector: Injector,
    private formBuilder: FormBuilder,
    private readonly provinceService: ProvinceService,
    private readonly regionService: RegionService,
    private readonly subregionService: SubregionService,
    private readonly votingDistrictsService: VotingDistrictService,
    private readonly wardService: WardService,
  ) {
    super(injector);
   }

  ngOnInit(): void {
    this.initializeForm();
    this.getProvinces();
    this.handleProvinceChanges();
    this.handleRegionChanges();
    this.handleSubregionChanges();
    this.handleWardChanges();
    this.contactDetailsForm.valueChanges.subscribe((res) => {
      if (this.contactDetailsForm.valid) {
        this.emit();
      }
    });
  }

  initializeForm() {
    this.contactDetailsForm = this.formBuilder.group({
      votingStation: ['', Validators.required],
      region: ['', Validators.required],
      emailAddress: ['', Validators.required],
      province: ['', Validators.required],
      subregion: ['',Validators.required],
      postalCode: ['', Validators.required],
      mobileNumber: ['', Validators.required],
      residentialAddress: ['', Validators.required],
      wardNumber: ['', Validators.required],
    });
  }

  get form() {
    return this.contactDetailsForm.controls;
  }

  emit() {
    const input = { ...this.contactDetailsForm.value };
    this.contactDetails.emit(input);
  }

  private getProvinces(): void {
    this.provinceService.findMany().subscribe({
      next: (results: GetProvinceDto[]): void => {
        this.provinces = results;
      },
      error: (error: HttpErrorResponse): void => {
        this.notify.error(MessagesEnum.FAILED_GET + 'provinces.', error.message ?? error.error);
      }
    });
  }

  private handleProvinceChanges(): void {
    this.contactDetailsForm.get('province')?.valueChanges.subscribe((provinceName: string) => {
      const selectedProvince = this.provinces.find(p => p.name === provinceName);
      if (selectedProvince) {
        this.regionService.findByProvince(selectedProvince.id).subscribe({
          next: (regions: GetRegionDto[]): void => {
            this.regions = regions;
            this.subregions = [];
            this.wards = [];
            this.votingDistricts = [];
            this.contactDetailsForm.patchValue({ region: '', subregion: '', wardNumber: '', votingStation: '' });
          },
          error: (error: HttpErrorResponse): void => {
            this.notify.error(MessagesEnum.FAILED_GET + 'regions.', error.message ?? error.error);
          }
        });
      }
    });
  }
  private handleRegionChanges(): void {
    this.contactDetailsForm.get('region')?.valueChanges.subscribe((regionName: string) => {
      const selectedRegion = this.regions.find(r => r.name === regionName);
      if (selectedRegion) {
        this.subregionService.findByRegion(selectedRegion.id).subscribe({
          next: (subregions: GetSubregionDto[]): void => {
            this.subregions = subregions;
            this.wards = [];
            this.votingDistricts = [];
            this.contactDetailsForm.patchValue({ subregion: '', wardNumber: '', votingStation: '' });
          },
          error: (error: HttpErrorResponse): void => {
            this.notify.error(MessagesEnum.FAILED_GET + 'subregions.', error.message ?? error.error);
          }
        });
      }
    });
  }
  
  private handleSubregionChanges(): void {
    this.contactDetailsForm.get('subregion')?.valueChanges.subscribe((subregionName: string) => {
      const selectedSubregion = this.subregions.find(s => s.name === subregionName);
      if (selectedSubregion) {
        this.wardService.findBySubregion(selectedSubregion.id).subscribe({
          next: (wards: GetWardDto[]): void => {
            this.wards = wards;
            this.votingDistricts = [];
            this.contactDetailsForm.patchValue({ wardNumber: '', votingStation: '' });
          },
          error: (error: HttpErrorResponse): void => {
            this.notify.error(MessagesEnum.FAILED_GET + 'wards.', error.message ?? error.error);
          }
        });
      }
    });
  }
  
  private handleWardChanges(): void {
    this.contactDetailsForm.get('wardNumber')?.valueChanges.subscribe((wardName: string) => {
      const selectedWard = this.wards.find(w => w.name === wardName);
      if (selectedWard) {
        this.votingDistrictsService.findByWard(selectedWard.id).subscribe({
          next: (votingDistricts: GetVotingDistrictDto[]): void => {
            this.votingDistricts = votingDistricts;
            this.contactDetailsForm.patchValue({ votingStation: '' });
          },
          error: (error: HttpErrorResponse): void => {
            this.notify.error(MessagesEnum.FAILED_GET + 'voting districts.', error.message ?? error.error);
          }
        });
      }
    });
  }
}
