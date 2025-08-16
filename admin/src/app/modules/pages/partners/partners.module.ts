import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewEditPartnerComponent } from './new-edit-partner/new-edit-partner.component';
import { PartnersComponent } from './partners.component';
import { PartnersRoutingModule } from './partners-routing.module';
import { SharedModule } from '@shared/shared.module';
import { PartnersCardComponent } from './components/partners-card/partners-card.component';
import { MatTooltipModule } from '@angular/material/tooltip';



@NgModule({
  declarations: [
    PartnersComponent,
    NewEditPartnerComponent,
    PartnersCardComponent
  ],
  imports: [
    CommonModule,
    PartnersRoutingModule,
    SharedModule,
    MatTooltipModule
  ]
})
export class PartnersModule { }
