import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatDrawer } from '@angular/material/sidenav';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { FuseMediaWatcherService } from '@fuse/services/media-watcher';
import { Subject, takeUntil } from 'rxjs';

@Component({
    selector: 'app-view-indigent-application',
    templateUrl: './view-indigent-application.component.html',
    styleUrls: ['./view-indigent-application.component.scss'],
})
export class ViewIndigentApplicationComponent implements OnInit, OnDestroy {
    @ViewChild('drawer') drawer: MatDrawer;
    drawerMode: 'over' | 'side' = 'side';
    drawerOpened: boolean = true;
    panels: any[] = [];
    title = 'Details';
    selectedPanel: string = 'biographics';
    private _unsubscribeAll: Subject<any> = new Subject<any>();
    indigentId: string;

    constructor(
        private router: Router,
        private _changeDetectorRef: ChangeDetectorRef,
        private _fuseMediaWatcherService: FuseMediaWatcherService,
        private activatedRoute: ActivatedRoute
    ) {
        this.activatedRoute.params.subscribe({
            next: (values: Params): void => {
                this.indigentId = values['indigentId'];
            },
        });
    }

    ngOnInit(): void {
        this.goToPanel(this.selectedPanel);
        // Setup available panels
        this.panels = [
            {
                id: 'biographics',
                icon: 'mat_outline:manage_accounts',
                title: 'Biographics',
                description: 'Candidate biographic information',
            },
            {
                id: 'occupants',
                icon: 'mat_outline:groups',
                title: 'Occupants',
                description: 'House hold occupants information',
            },
            {
                id: 'documents',
                icon: 'heroicons_outline:document',
                title: 'Documents',
                description: 'Supporting documents',
            },
        ];

        // Subscribe to media changes
        this._fuseMediaWatcherService.onMediaChange$
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe(({ matchingAliases }) => {
                // Set the drawerMode and drawerOpened
                if (matchingAliases.includes('lg')) {
                    this.drawerMode = 'side';
                    this.drawerOpened = true;
                } else {
                    this.drawerMode = 'over';
                    this.drawerOpened = false;
                }

                // Mark for check
                this._changeDetectorRef.markForCheck();
            });
        this.selectedPanel = this.router.url.split('/')[2];
    }

    ngOnDestroy(): void {
        // Unsubscribe from all subscriptions
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }

    goToPanel(panel: string): void {
        this.selectedPanel = panel;
        this.router.navigate([`indigent/view-indigent-applications/${this.indigentId}`, panel], {
            state: { indigentId: this.indigentId },
            replaceUrl: true,
        });

        // Close the drawer on 'over' mode
        if (this.drawerMode === 'over') {
            this.drawer.close();
        }
    }

    getPanelInfo(id: string): any {
        return this.panels.find((panel) => panel.id === id)?.title;
    }

    trackByFn(index: number, item: any): any {
        return item.id || index;
    }
}
