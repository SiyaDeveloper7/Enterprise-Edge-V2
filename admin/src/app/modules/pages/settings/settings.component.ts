import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatDrawer } from '@angular/material/sidenav';
import { Router } from '@angular/router';
import { FuseMediaWatcherService } from '@fuse/services/media-watcher';
import { Subject, takeUntil } from 'rxjs';

@Component({
    selector: 'app-settings',
    templateUrl: './settings.component.html',
    styleUrls: ['./settings.component.scss'],
})
export class SettingsComponent implements OnInit, OnDestroy {
    @ViewChild('drawer') drawer: MatDrawer;
    drawerMode: 'over' | 'side' = 'side';
    drawerOpened: boolean = true;
    panels: any[] = [];
    selectedPanel: string = 'business-information';
    private _unsubscribeAll: Subject<any> = new Subject<any>();

    constructor(
        private router: Router,
        private _changeDetectorRef: ChangeDetectorRef,
        private _fuseMediaWatcherService: FuseMediaWatcherService
    ) { }

    ngOnInit(): void {
        // Setup available panels
        this.panels = [
            {
                id: 'users',
                icon: 'mat_outline:manage_accounts',
                title: 'Users',
                description: 'Manage System Users',
            },
            {
                id: 'branches',
                icon: 'mat_outline:stairs',
                title: 'Branches',
                description: 'Manage Party Branches',
            },
            {
                id: 'e-services',
                icon: 'heroicons_outline:map',
                title: 'E-Services',
                description: 'Manage E-Services',
            },
             {
                id: 'eservice-types',
                icon: 'mat_outline:category',
                title: 'E-Service Types',
                description: 'Manage E-Service Types',
            },
            {
                id: 'voting-district',
                icon: 'mat_outline:how_to_vote',
                title: 'Voting District',
                description: 'Manage Voting District',
            },
            {
                id: 'ward',
                icon: 'pin_drop',
                title: 'Ward',
                description: 'Manage Ward',
            },
            {
                id: 'subregion',
                icon: 'segment',
                title: 'Sub-Region',
                description: 'Manage Subregion',
            },
            {
                id: 'region',
                icon: 'layers',
                title: 'Region',
                description: 'Manage Region',
            },
            {
                id: 'province',
                icon: 'flag',
                title: 'Province',
                description: 'Manage Province',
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
        this.router.navigate(['/settings', panel], { replaceUrl: true });

        // Close the drawer on 'over' mode
        if (this.drawerMode === 'over') {
            this.drawer.close();
        }
    }

    getPanelInfo(id: string): any {
        return this.panels.find((panel) => panel.id === id);
    }

    trackByFn(index: number, item: any): any {
        return item.id || index;
    }
}
