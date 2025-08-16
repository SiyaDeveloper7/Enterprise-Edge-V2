import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncidentComponent } from './incident.component';
import { ActivatedRoute } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ToastrService } from 'ngx-toastr';
import { FuseConfirmationService } from '@fuse/services/confirmation';

describe('IncidentComponent', () => {
    let component: IncidentComponent;
    let fixture: ComponentFixture<IncidentComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [IncidentComponent],
            imports: [HttpClientTestingModule],
            providers: [
                { provide: ActivatedRoute, useValue: {} },
                { provide: ToastrService, useValue: {} },
                { provide: FuseConfirmationService, useValue: {} },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(IncidentComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
