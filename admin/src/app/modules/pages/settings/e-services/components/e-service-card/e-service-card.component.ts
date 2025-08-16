import { Component, Input, OnInit } from '@angular/core';
import { GetEserviceDto } from '@openapi/model/getEserviceDto';
import { Router } from '@angular/router';

@Component({
    selector: 'app-e-service-card',
    templateUrl: './e-service-card.component.html',
    styleUrls: ['./e-service-card.component.scss'],
})
export class EServiceCardComponent implements OnInit {
    @Input() eservice: GetEserviceDto;

    constructor(private router: Router) {}

    ngOnInit(): void {}

    viewEService(id: string): void {
        this.router.navigate([`settings/e-services/${id}/`]);
    }
}
