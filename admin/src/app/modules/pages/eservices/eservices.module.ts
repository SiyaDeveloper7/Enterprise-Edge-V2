import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EservicesComponent } from './eservices.component';
import { EservicesRoutingModule } from '@pages/eservices/eservices-routing.module';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { SharedModule } from '@shared/shared.module';
import { ProvinceCardComponent } from '@shared/components/province-card/province-card.component';
import { ProvinceCardModule } from '@shared/components/province-card/province-card.module';

@NgModule({
    declarations: [EservicesComponent],
    imports: [
        CommonModule,
        EservicesRoutingModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        SharedModule,
        ProvinceCardModule
    ],
    providers: [ProvinceCardComponent]
})
export class EservicesModule {}
