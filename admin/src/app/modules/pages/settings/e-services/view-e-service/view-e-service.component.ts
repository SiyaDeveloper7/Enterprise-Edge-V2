import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EserviceService, GetEserviceDto, GetPartnerDto, PartnerService } from '@openapi/index';

@Component({
  selector: 'app-view-e-service',
  templateUrl: './view-e-service.component.html',
  styleUrls: ['./view-e-service.component.scss']
})
export class ViewEServiceComponent implements OnInit {
  eservice: GetEserviceDto;
  partner: GetPartnerDto | null = null;

  constructor(
    private route: ActivatedRoute,
    private eserviceService: EserviceService,
     private partnerService: PartnerService
  ) { }

ngOnInit(): void {
  const id = this.route.snapshot.paramMap.get('id');
  if (id) {
    this.eserviceService.findOne(id).subscribe({
      next: (res) => {
        this.eservice = res;
      },
      error: (err) => console.error('Failed to fetch eService', err),
    });
  }
}
}


