import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
    selector: 'app-component-header',
    templateUrl: './component-header.component.html',
    styleUrls: ['./component-header.component.scss'],
})
export class ComponentHeaderComponent implements OnInit {
    
    @Input() showAdd: boolean = true;
    @Output() triggerSearch: EventEmitter<string> = new EventEmitter();
    @Output() triggerAdd: EventEmitter<void> = new EventEmitter();
    search: FormControl<string> = new FormControl();

    ngOnInit(): void {
        this.search.valueChanges.subscribe((value: string) => this.triggerSearch.emit(value));
    }

    add = (): void => this.triggerAdd.emit();

};