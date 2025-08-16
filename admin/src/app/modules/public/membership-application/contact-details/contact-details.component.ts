import { HttpErrorResponse } from '@angular/common/http';
import { Component, EventEmitter, Injector, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GetRegionDto, GetSubregionDto, GetVotingDistrictDto, GetWardDto, RegionService, SubregionService, VotingDistrictService, WardService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { provinces } from '@shared/data/provinces';
import { provincesregions } from '@shared/data/provinces-subregions';
import { MessagesEnum } from '@shared/enums/messages.enum';

@Component({
  selector: 'app-contact-details',
  templateUrl: './contact-details.component.html',
  styleUrls: ['./contact-details.component.scss']
})
export class ContactDetailsComponent extends AppBaseComponent implements OnInit {
  @Input() contactDetailsForm: FormGroup;;
  @Output() emitContactDetailsForm = new EventEmitter<FormGroup>();
  provinces = provincesregions;
  provincesSubregions: string[] = [];
  regions: GetRegionDto[] = []; 
  subregions: GetSubregionDto[] = [];
  votingDistricts: GetVotingDistrictDto[] = [];
  wards: GetWardDto[] = [];

  constructor(
    injector: Injector,
    private fb: FormBuilder,
    private readonly regionService: RegionService,
    private readonly subregionService: SubregionService,
    private readonly votingDistrictsService: VotingDistrictService,
    private readonly wardService: WardService,
  ) { 
    super(injector);
  }

  ngOnInit(): void {
    this.initializeForm();
    this.getRegions();
    this.getVotingDistricts();
    this.getSubregions();
    this.getWards();
    // this.handleProvinceChange();
    this.contactDetailsForm.valueChanges.subscribe(() => {
      this.emit();
    })
  }

  initializeForm() {
    this.contactDetailsForm = this.fb.group({
      emailAddress: ['', Validators.required],
      votingStation: ['', Validators.required],
      mobileNumber: ['', Validators.required],
      subregion: ['', Validators.required],
      region: ['', Validators.required],
      residentialAddress: ['', Validators.required],
      postalCode: ['', Validators.required],
      province: ['', Validators.required],
      wardNumber: ['', Validators.required],
    });
    this.emit();
  }

  get form() {
    return this.contactDetailsForm.controls;
  }

  emit() {
    this.emitContactDetailsForm.emit(this.contactDetailsForm);
  }

  // handleProvinceChange(): void {
  //   this.contactDetailsForm.get('province')?.valueChanges.subscribe((selectedProvince) => {
  //     const found = this.provinces.find(p => p.name === selectedProvince);
  //     this.region = found ? found.region : []; // Get regions based on the selected province
  //     this.contactDetailsForm.get('region')?.setValue(''); // Reset region field
  //   });
  // }

  private getRegions(): void {
      this.regionService.findMany().subscribe({
        next: (results: GetRegionDto[]): void => {
          this.regions = results;
        },
        error: (error: HttpErrorResponse): void => {
          this.notify.error(MessagesEnum.FAILED_GET + 'region.', error.message ?? error.error);
        }
      });
    }
  
     private getSubregions = (): void => {
        this.subregionService.findManySubregion().subscribe({
          next: (results: GetSubregionDto[]): void => {
            this.subregions = results;
          },
          error: (error: HttpErrorResponse): void => {
            this.notify.error(MessagesEnum.FAILED_GET + 'sub regions.', error.message ?? error.error);
          }
        });
      };
  
      private getVotingDistricts = (): void => {
        this.votingDistrictsService.findManyVotingDistrict().subscribe({
          next: (results: GetVotingDistrictDto[]): void => {
            this.votingDistricts = results;
          },
          error: (error: HttpErrorResponse): void => {
            this.notify.error(MessagesEnum.FAILED_GET + 'voting districts.', error.message ?? error.error);
          }
        });
      };
  
       private getWards = (): void => {
          this.wardService.findManyWard().subscribe({
            next: (results: GetWardDto[]): void => {
              this.wards = results;
            },
            error: (error: HttpErrorResponse): void => {
              this.notify.error(MessagesEnum.FAILED_GET + 'wards.', error.message ?? error.error);
            }
          });
        };
}
