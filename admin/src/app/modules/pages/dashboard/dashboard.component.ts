import {
    ChangeDetectionStrategy,
    Component,
    Injector,
    OnInit,
    ViewEncapsulation,
} from '@angular/core';
import { AppBaseComponent } from '@shared/components/app-base.component';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent extends AppBaseComponent implements OnInit {

    constructor(
        injector: Injector,
    ) {
        super(injector);
    }

    ngOnInit(): void {
    }

}
