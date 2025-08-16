import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
// import { Category } from '@openapi/index';
import { CategoryFormComponent } from '@pages/settings/e-services/new-edit-e-service/components/e-service-categories/components/category-form/category-form.component';

@Component({
    selector: 'app-e-service-categories',
    templateUrl: './e-service-categories.component.html',
    styleUrls: ['./e-service-categories.component.scss'],
})
export class EServiceCategoriesComponent implements OnInit {
    // @Input() categories: Category[] = [];
    // @Output() categoriesChange = new EventEmitter<Category[]>();

    constructor(private dialog: MatDialog) {}

    ngOnInit(): void {}

    newCategory(): void {
        this.dialog
            .open(CategoryFormComponent, {
                minWidth: '50vw',
                disableClose: true,
            })
            .afterClosed()
            .subscribe((res) => {
                if (res) {
                    // this.categories.push(res);
                    // this.categoriesChange.emit(this.categories);
                }
            });
    }

    deleteCategory(index: number): void {
        // this.categories.splice(index, 1);
        // this.categoriesChange.emit(this.categories);
    }
}
