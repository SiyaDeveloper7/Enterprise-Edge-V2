import { Injector } from '@angular/core';
import { FuseConfirmationService } from '@fuse/services/confirmation';
import { ToastrService } from 'ngx-toastr';

export abstract class AppBaseComponent {
    totalCount: number = 1;
    pageSize = 10;
    pageIndex = 1;
    skipCount = 0;

    notify: ToastrService;
    fuseConfirmationService: FuseConfirmationService;

    constructor(injector: Injector) {
        this.notify = injector.get(ToastrService);
        this.fuseConfirmationService = injector.get(FuseConfirmationService);
    }

    fuseWarnDelete = (text: string): any => {
        return this.fuseConfirmationService.delete(text).afterClosed();
    };

    fuseWarnClose = (): any => {
        return this.fuseConfirmationService.confirmationModal().afterClosed();
    };

    fuseConfirmSubmission = (text: string): any => {
        return this.fuseConfirmationService.confirmationModal(text).afterClosed();
    };

    setTableData = (data: any): any => {
        return data.length > this.pageSize ? data.splice(0, this.pageSize) : data;
    };

    changePageIndex = (index: number, fullList: any[]): any => {
        const startIndex: number = index > 1 ? index * this.pageSize - this.pageSize : 0;
        const endIndex: number = index * this.pageSize;
        return fullList.slice(startIndex, endIndex);
    };

    renderDate = (date: string, hideTime?: boolean): string =>
        new Date(date).toDateString() +
        ' ' +
        new Date(date).toTimeString().substring(0, hideTime ? 0 : 8);
}
