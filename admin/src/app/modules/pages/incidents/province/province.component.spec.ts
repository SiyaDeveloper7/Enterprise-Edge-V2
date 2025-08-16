import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProvinceComponent } from './province.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ToastrService } from 'ngx-toastr';
import { FuseConfirmationService } from '@fuse/services/confirmation';

describe('ProvinceComponent', () => {
    let component: ProvinceComponent;
    let fixture: ComponentFixture<ProvinceComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProvinceComponent],
            imports: [HttpClientTestingModule],
            providers: [
                { provide: ToastrService, useValue: {} },
                { provide: FuseConfirmationService, useValue: {} },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(ProvinceComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
