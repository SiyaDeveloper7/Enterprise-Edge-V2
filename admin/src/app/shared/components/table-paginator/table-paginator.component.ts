import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';

@Component({
    selector: 'app-table-paginator',
    templateUrl: './table-paginator.component.html',
    styleUrls: ['./table-paginator.component.scss'],
})
export class TablePaginatorComponent implements OnChanges {
    @Input() total: number;
    @Input() pageSize: number;
    @Input() pageIndex: number = 0;
    @Output() changed: EventEmitter<number> = new EventEmitter();
    totalPages: number;
    paginationItems: number[] = [];

    constructor() {}

    ngOnChanges(changes: SimpleChanges): void {
        if (
            (changes.pageIndex && changes.pageIndex.currentValue) ||
            (changes.total && changes.total.currentValue) ||
            (changes.pageSize && changes.pageSize.currentValue)
        ) {
            this.setPaginationItems();
        }
    }

    setPageIndex(index: number) {
        if (index > -1 && index <= this.totalPages) {
            this.pageIndex = index;
            this.changed.emit(this.pageIndex);
        }
    }

    setPaginationItems() {
        this.totalPages = Math.ceil(this.total / this.pageSize);
        this.paginationItems = this.getPages(this.pageIndex, this.totalPages);
    }

    private getPages(pageIndex: number, totalPages: number): number[] {
        if (totalPages <= 7) {
            return [...Array(totalPages).keys()].map((x) => ++x);
        }

        if (pageIndex > 5) {
            if (pageIndex >= totalPages - 4) {
                return [
                    1,
                    -1,
                    totalPages - 4,
                    totalPages - 3,
                    totalPages - 2,
                    totalPages - 1,
                    totalPages,
                ];
            } else {
                return [1, -1, pageIndex - 1, pageIndex, pageIndex + 1, -1, totalPages];
            }
        }
        return [1, 2, 3, 4, -1, totalPages - 1, totalPages];
    }
}
