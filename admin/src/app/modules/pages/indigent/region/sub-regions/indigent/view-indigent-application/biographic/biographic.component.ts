import { Component, Injector, OnChanges, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { GetIndigentDto, IndigentService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';

@Component({
    selector: 'app-biographic',
    templateUrl: './biographic.component.html',
    styleUrls: ['./biographic.component.scss'],
})
export class BiographicComponent extends AppBaseComponent implements OnInit, OnChanges {
    indigentId: string;
    demographicForm: FormGroup;
    indigent: GetIndigentDto;

    constructor(
        injector: Injector,
        private router: Router,
        private indigentService: IndigentService,
        private fb: FormBuilder
    ) {
        super(injector);

        const state = this.router.getCurrentNavigation()?.extras?.state;
        this.indigentId = state?.indigentId;
    }
    ngOnChanges() {
        if (this.indigentId) this.getIndigent();
    }

    ngOnInit(): void {
        this.initializeForm();
        this.getIndigent();
    }

    initializeForm() {
        this.demographicForm = this.fb.group({
            lastName: [''],
            firstName: [''],
            contactNumber: [''],
            idNumber: [''],
            maritalStatus: [''],
            spouseFirstName: [''],
            spouseLastName: [''],
            spouseIdNumber: [''],
            MariageType: [''],
            houseHoldHeadDisabled: [false],
            houseHoldHeadPensioner: [true],
            totalHouseHoldIncome: [''],
        });
    }

    private patch = (): void => {
        this.demographicForm.patchValue(this.indigent);
    };
    getIndigent() {
        this.indigentService.findOne(this.indigentId).subscribe({
            next: (res: GetIndigentDto) => {
                this.indigent = res;
                this.patch();
            },
            error: (error) => {
                this.notify.error('Error fetching biographic info..', error);
            },
        });
    }
}
