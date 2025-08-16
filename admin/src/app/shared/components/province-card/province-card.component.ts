import { Component, EventEmitter, Input, Output } from '@angular/core';
import { GetProvinceDto } from '@openapi/index';

@Component({
    selector: 'app-province-card',
    template: `
        <fuse-card class="flex flex-col items-center max-w-80 w-full p-4 h-full">
            <mat-icon color="primary" class="icon-size-16">place</mat-icon>
            <div class="text-xl font-semibold leading-tight text-center my-2">
                {{ province?.name | titlecase }}
            </div>
            <div class="flex flex-wrap text-md justify-center">
                <div class="whitespace-nowrap h-10">
                    <span
                        class="bg-red-100 text-red-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded"
                    >
                        <strong>{{ province?.totalRegions }}</strong>
                        <span>
                            {{
                                province?.totalRegions > 1 || province?.totalRegions === 0
                                    ? 'Regions'
                                    : 'Region'
                            }}
                        </span>
                    </span>
                </div>
            </div>
            <mat-divider class="my-1 w-full"></mat-divider>
            <button
                color="primary"
                mat-button
                class="rounded-full"
                (click)="handleViewClick(province)"
            >
                View
            </button>
        </fuse-card>
    `,
    styleUrls: [],
})
export class ProvinceCardComponent {
    @Input() province: GetProvinceDto;
    @Output() emitViewClick: EventEmitter<GetProvinceDto> = new EventEmitter();

    handleViewClick = (province: GetProvinceDto): void => this.emitViewClick.emit(province);
}
