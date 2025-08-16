import { Component, EventEmitter, Injector, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { AppBaseComponent } from '../app-base.component';
import { ExtraActionOptionsInterface } from './helper/extra-action-options-interface';

@Component({
  selector: 'app-shared-table',
  templateUrl: './shared-table.component.html',
  styleUrls: ['./shared-table.component.scss']
})
export class SharedTableComponent<T> extends AppBaseComponent implements OnChanges {

  @Input() displayedColumns: string[] = [];
  @Input() data: T[] = [];
  @Input() showView: boolean = false;
  @Input() showEdit: boolean = true;
  @Input() showDelete: boolean = true;
  @Input() extraActionOptions: ExtraActionOptionsInterface | null = null;;
  @Output() trigger: EventEmitter<T> = new EventEmitter();
  @Output() triggerView: EventEmitter<T> = new EventEmitter();
  @Output() triggerEdit: EventEmitter<T> = new EventEmitter();
  @Output() triggerDelete: EventEmitter<T> = new EventEmitter();
  dataSource: MatTableDataSource<T> = new MatTableDataSource([]);

  constructor(injector: Injector) { super(injector); }

  ngOnChanges(changes: SimpleChanges): void {
    this.data = [...changes.data.currentValue];
    this.dataSource = new MatTableDataSource(this.setTableData([...this.data]));
    this.totalCount = this.data.length;
    this.paginate(1);
  };

  extraAction = (data: T): void => {
    this.trigger.emit(data);
  };

  view = (data: T): void => {
    this.triggerView.emit(data);
  };

  edit = (data: T): void => {
    this.triggerEdit.emit(data);
  };

  delete = (data: T): void => {
    this.triggerDelete.emit(data);
  };

  renderColumnName = (value: string): string => value.split('.')[0];

  renderValue = (data: any, keys: string): string => {
    let keysArray: string[] = keys.split('.');
    if(keysArray.length === 1) return data[keysArray[0]];
    if(!keysArray[1].toString().includes('[')) return data[keysArray[1]];
    const indexEntity: number = keysArray[1].toString().indexOf('[');
    const entity: string = keysArray[1].substring(0, indexEntity);
    const propArray: string[] = keysArray[1].substring(indexEntity).replace('[', '').replace(']', '').split(',').map((key: string) => key.trim());
    let result: string = '';
    const entityData: any = data[entity];
    propArray.forEach((key: string) => result += entityData[key] + ' ');
    return result;
  };

  paginate = (index: number) =>
    (this.dataSource = new MatTableDataSource(this.changePageIndex(index, this.data)));

};