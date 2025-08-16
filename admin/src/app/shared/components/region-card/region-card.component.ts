import { Component, EventEmitter,Input, OnInit, Output } from '@angular/core';
import { GetRegionDto } from '@openapi/index';

@Component({
  selector: 'app-region-card',
  templateUrl: './region-card.component.html',
  styleUrls: ['./region-card.component.scss']
})
export class RegionCardComponent {
    @Input() region: GetRegionDto;
    @Input() isSettings: boolean = false;
    @Output() emitViewClick: EventEmitter<GetRegionDto> = new EventEmitter();
    @Output() emitEditClick: EventEmitter<GetRegionDto> = new EventEmitter();
    @Output() emitDeleteClick: EventEmitter<GetRegionDto> = new EventEmitter();

    handleViewClick = (region: GetRegionDto): void => this.emitViewClick.emit(region);

    handleEditClick = (region: GetRegionDto): void => this.emitEditClick.emit(region);

    handleDeleteClick = (region: GetRegionDto): void => this.emitDeleteClick.emit(region);

}
