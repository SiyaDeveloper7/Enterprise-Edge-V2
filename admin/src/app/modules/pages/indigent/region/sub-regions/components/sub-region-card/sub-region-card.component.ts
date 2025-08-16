import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GetSubregionDto } from '@openapi/index';

@Component({
  selector: 'app-sub-region-card',
  templateUrl: './sub-region-card.component.html',
  styleUrls: ['./sub-region-card.component.scss']
})
export class SubRegionCardComponent implements OnInit {
@Input() subregion: GetSubregionDto;
    @Input() fromEservice?: boolean = false;
    totalCount: number = 0;
    constructor(
        private router: Router,
        // private regionService: SubregionService
    ) {}

    ngOnInit(): void {}

    viewSubregion = (id: string): void => {
        if (this.fromEservice) {
            this.router.navigate([`indigent/${this.router.url}/${id}/applications`]);
        } else {
            this.router.navigate([`/${this.router.url}/${id}/applications`]);
        }
    };

}
