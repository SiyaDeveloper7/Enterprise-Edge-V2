import { Component, Injector, OnInit } from '@angular/core';
import { ProvinceService } from '@openapi/api/province.service';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { GetProvinceDto } from '@openapi/model/getProvinceDto';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { Router } from '@angular/router';

@Component({
    selector: 'app-eservices',
    templateUrl: './eservices.component.html',
    styleUrls: ['./eservices.component.scss'],
})
export class EservicesComponent extends AppBaseComponent implements OnInit {
    provinces: GetProvinceDto[] = [];
    provincesPageSize: number = 5;
    totalCount: number = 0;
    constructor(
        injector: Injector,
        private readonly router: Router,
        private provinceService: ProvinceService
    ) {
        super(injector);
    }

    ngOnInit(): void {
        this.getProvinces();
    }

    handleViewProvinceClick(province: GetProvinceDto): void {
        this.router.navigate([`/eservices/${province.id}/regions`]);
    }

    private getProvinces = (): void => {
        this.provinceService.filterMany({countRegions: true} as any).subscribe({
            next: (res: GetProvinceDto[]): void => {
                this.provinces = res;
            },
            error: (expception: any): void => {
                this.notify.error(
                    MessagesEnum.FAILED_GET + 'provinces',
                    expception.error.message
                );
            },
        });
    };

    setPageIndex = (index: number) => { };
}
