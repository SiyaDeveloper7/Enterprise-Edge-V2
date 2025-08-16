import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GetProvinceDto } from '@openapi/index';

@Component({
    selector: 'app-province-card',
    templateUrl: './province-card.component.html',
    styleUrls: ['./province-card.component.scss'],
})
export class ProvinceCardComponent implements OnInit {
    @Input() province: GetProvinceDto;

    constructor(private router: Router) {}

    ngOnInit(): void {}

    viewProvince(id: string): void {
        this.router.navigate([`indigent/regions/${id}`]);
    }
}
