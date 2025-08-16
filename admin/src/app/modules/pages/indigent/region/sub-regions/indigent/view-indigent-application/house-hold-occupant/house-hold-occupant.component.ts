import { Component, Injector, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { GetHouseHoldOccupantDto, HouseHoldOccupantService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { items } from 'app/mock-api/apps/file-manager/data';

@Component({
    selector: 'app-house-hold-occupant',
    templateUrl: './house-hold-occupant.component.html',
    styleUrls: ['./house-hold-occupant.component.scss'],
})
export class HouseHoldOccupantComponent extends AppBaseComponent implements OnInit {
    indigentId: string;
    occupantsForm: FormGroup;
    constructor(
        injector: Injector,
        private occupantService: HouseHoldOccupantService,
        private router: Router,
        private fb: FormBuilder
    ) {
        super(injector);
        const state = this.router.getCurrentNavigation()?.extras?.state;
        this.indigentId = state?.indigentId;
    }

    ngOnInit(): void {
        this.occupantsForm = this.fb.group({
            occupantArray: this.fb.array([]),
        });
        this.getOccupants();
    }

    get occupantArray() {
        return this.occupantsForm.get('occupantArray') as FormArray;
    }

    private addOccupant(occupant: GetHouseHoldOccupantDto) {
        const occupantFormGroup = this.fb.group({
            firstName: [occupant?.firstName],
            lastName: [occupant?.lastName],
            age: [occupant?.age],
            income: [occupant?.income],
        });

        console.log(this.occupantArray);
        this.occupantArray.push(occupantFormGroup);
    }

    private getOccupants = (): void => {
        this.occupantService.findManyByIndigentId(this.indigentId).subscribe({
            next: (res: GetHouseHoldOccupantDto[]) => {
                res.forEach((item: GetHouseHoldOccupantDto) => {
                    this.addOccupant(item);
                });
            },
            error: (error) => {
                this.notify.error('Error fetching occupants');
            },
        });
    };
}
