import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { RouterModule } from '@angular/router';

import { PageTitleComponent } from './components/page-title/page-title.component';
import { TablePaginatorComponent } from './components/table-paginator/table-paginator.component';
import { DragAndDropDirective } from './directives/drag-and-drop.directive';
import { BoolYesNoPipe } from './pipes/bool-yes-no.pipe';
import { DisplayEnumKeysPipe } from './pipes/display-enum-keys.pipe';
import { EnumKeyPipe } from './pipes/enum-key.pipe';
import { TruncatePipe } from './pipes/truncate.pipe';
import { WordifyPipe } from './pipes/wordify.pipe';
import { UiModule } from './ui.module';
import { SafeUrlPipe } from '@shared/pipes/safe-url.pipe';
import { ConvertMonthToText } from './pipes/convert-month-to-text.pipe';
import { SharedTableComponent } from './components/shared-table/shared-table.component';
import { ComponentHeaderComponent } from './components/component-header/component-header.component';

const MODULES = [FormsModule, ReactiveFormsModule, UiModule, MatDividerModule];
const COMPONENTS = [TablePaginatorComponent, PageTitleComponent, SharedTableComponent, ComponentHeaderComponent];
const PIPES = [
    TruncatePipe,
    BoolYesNoPipe,
    DisplayEnumKeysPipe,
    EnumKeyPipe,
    WordifyPipe,
    SafeUrlPipe,
    ConvertMonthToText,
];
const DIRECTIVES = [DragAndDropDirective];
@NgModule({
    imports: [CommonModule, RouterModule, ...MODULES],
    exports: [CommonModule, ...MODULES, ...COMPONENTS, ...PIPES, ...DIRECTIVES],
    declarations: [...COMPONENTS, ...PIPES, ...DIRECTIVES],
})
export class SharedModule {}
