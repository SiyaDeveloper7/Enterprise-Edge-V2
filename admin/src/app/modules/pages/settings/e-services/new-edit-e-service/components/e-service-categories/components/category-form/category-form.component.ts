import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
// import { Category } from '@openapi/index';

@Component({
    selector: 'app-category-form',
    templateUrl: './category-form.component.html',
    styleUrls: ['./category-form.component.scss'],
})
export class CategoryFormComponent implements OnInit {
    categoryForm: FormGroup;
    // @Output() categoryCreated = new EventEmitter<Category>();

    constructor(
        private fb: FormBuilder,
        private dialogRef: MatDialogRef<CategoryFormComponent>
    ) {}

    ngOnInit(): void {
        this.categoryForm = this.fb.group({
            name: ['', Validators.required],
            subs: this.fb.array([this.createSubcategory()]),
        });
    }

    get subs(): FormArray {
        return this.categoryForm.get('subs') as FormArray;
    }

    createSubcategory(): FormGroup {
        return this.fb.group({
            name: ['', Validators.required],
            url: ['', Validators.required],
            canApply: [false],
            price: [null],
        });
    }

    addSubcategory(): void {
        this.subs.push(this.createSubcategory());
    }

    removeSubcategory(index: number): void {
        this.subs.removeAt(index);
    }

    save(): void {
        if (this.categoryForm.valid) {
            this.dialogRef.close(this.categoryForm.value);
        }
    }

    warnClose = (): void => {
        this.dialogRef.close();
    };
}
