import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewIncidentComponent } from './view-incident.component';
import { ActivatedRoute } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ToastrService } from 'ngx-toastr';
import { FuseConfirmationService } from '@fuse/services/confirmation';

describe('ViewIncidentComponent', () => {
    let component: ViewIncidentComponent;
    let fixture: ComponentFixture<ViewIncidentComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ViewIncidentComponent],
            imports: [HttpClientTestingModule],
            providers: [
                { provide: ActivatedRoute, useValue: {} },
                { provide: ToastrService, useValue: {} },
                { provide: FuseConfirmationService, useValue: {} },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(ViewIncidentComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
