import { Component, Injector, OnInit } from '@angular/core';
import { GetEserviceDto } from '@openapi/model/getEserviceDto';
import { EserviceService } from '@openapi/api/eservice.service';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { MatDialog } from '@angular/material/dialog';
import { NewEditEServiceComponent } from '@pages/settings/e-services/new-edit-e-service/new-edit-e-service.component';
import { NewEditType } from '@shared/models/new-edit-type.enum';
import { HttpErrorResponse } from '@angular/common/http';
import { MessagesEnum } from '@shared/enums/messages.enum';
import { Router } from '@angular/router';

@Component({
    selector: 'app-e-services',
    templateUrl: './e-services.component.html',
    styleUrls: ['./e-services.component.scss'],
})
export class EServicesComponent extends AppBaseComponent implements OnInit {
    eServices: GetEserviceDto[] = [];
    displayedColumns: string[] = [
        'name',
        // 'description',
        'actions',
    ];
    constructor(
        injector: Injector,
        private eserviceService: EserviceService,
         private router: Router,
        private dialog: MatDialog
    ) {
        super(injector);
    }

    ngOnInit(): void {
        this.getEServices();
    }

    newEditEService = (eService?: GetEserviceDto): void => {
        this.dialog.open(NewEditEServiceComponent, {
            minWidth: '60vw',
            disableClose: true,
            data: {
                prefix: eService ? NewEditType.EDIT : NewEditType.NEW,
                eService: eService
            },
        })
            .afterClosed()
            .subscribe((result) => {
                if (!result) return;
                const eServices: GetEserviceDto[] = [...this.eServices.filter((eService: GetEserviceDto) => eService.id !== result.id)];
                eServices.unshift(result);
                this.eServices = eServices;
            });
    };


    handleSearch = (value: string): void => { };

    handleView = (eservice: GetEserviceDto): Promise<boolean> => {
        return this.router.navigate(['settings/e-services/view', eservice.id]);
    }

    handleDelete = (eservice: any): void => {
        this.fuseWarnDelete(eservice.name).subscribe((response: string) => {
            if (response !== 'confirmed') return;
            this.eserviceService._delete(eservice.id).subscribe({
                next: (result: GetEserviceDto): void => {
                    this.eServices = [...this.eServices.filter((eservice: GetEserviceDto) => eservice.id !== result.id)];
                    this.notify.success(MessagesEnum.SUCCESSFUL_DELETE + ' e-service');
                },
                error: (error: HttpErrorResponse): void => {
                    this.notify.error(MessagesEnum.FAILED_DELETE + ' e-service.', error.message ?? error.error);
                },
            });
        })
        const eServices: GetEserviceDto[] = [...this.eServices.filter(u => u.id !== eservice.id)];
        eServices.unshift(eservice);
        this.eServices = eServices;
    };


    setPageIndex = (index: number) => { };

    private getEServices = (): void => {
        this.eserviceService.findMany().subscribe({
            next: (res: GetEserviceDto[]): void => {
                this.eServices = res;
                console.log(res);
                
            },
            error: (error: HttpErrorResponse): void => {
                this.notify.error(MessagesEnum.FAILED_GET + 'e-services.', error.message ?? error.error);
            }
        });
    };
}
