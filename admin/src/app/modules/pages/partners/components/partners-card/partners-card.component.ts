import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { GetPartnerDto } from '@openapi/index';

@Component({
  selector: 'app-partners-card',
  templateUrl: './partners-card.component.html',
  styleUrls: ['./partners-card.component.scss']
})
export class PartnersCardComponent implements OnInit {
  @Input() partner: GetPartnerDto;
  @Output() edit = new EventEmitter<GetPartnerDto>();
  @Output() delete = new EventEmitter<GetPartnerDto>();

  constructor() { }

  ngOnInit(): void {
  }

    onEdit(): void {
    this.edit.emit(this.partner);
  }

  onDelete(): void {
    this.delete.emit(this.partner);
  }
}
