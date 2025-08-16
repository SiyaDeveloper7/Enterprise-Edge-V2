import { Component, Injector, OnInit } from '@angular/core';
import { GetProvinceDto, ProvinceService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';

@Component({
    selector: 'app-indigent',
    templateUrl: './indigent.component.html',
    styleUrls: ['./indigent.component.scss'],
})
export class IndigentComponent extends AppBaseComponent implements OnInit {
    provinces: GetProvinceDto[] = [];
    provincesPageSize: number = 5;
    totalCount: number = 0;

    constructor(
        injector: Injector,
        private provinceService: ProvinceService
    ) {
        super(injector);
    }

    ngOnInit(): void {
        this.getProvinces();
    }

    private getProvinces = (): void => {
        this.provinceService.findMany().subscribe({
            next: (res: GetProvinceDto[]): void => {
                this.provinces = res;
            },
            error: (): void => {},
        });
    };

    setPageIndex = (index: number) => {};
}
