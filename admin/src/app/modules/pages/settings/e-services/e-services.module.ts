import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EServicesComponent } from './e-services.component';
import { EServicesRoutingModule } from '@pages/settings/e-services/e-services-routing.module';
import { EServiceCardComponent } from './components/e-service-card/e-service-card.component';
import { FuseCardModule } from '../../../../../@fuse/components/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { SharedModule } from '@shared/shared.module';
import { NewEditEServiceComponent } from './new-edit-e-service/new-edit-e-service.component';
import { MatStepperModule } from '@angular/material/stepper';
import { MatListModule } from '@angular/material/list';
import { ViewEServiceComponent } from './view-e-service/view-e-service.component';
import { CategoryFormComponent } from './new-edit-e-service/components/e-service-categories/components/category-form/category-form.component';
import { EServiceCategoriesComponent } from './new-edit-e-service/components/e-service-categories/e-service-categories.component';
@NgModule({
    declarations: [
        EServicesComponent,
        EServiceCardComponent,
        NewEditEServiceComponent,
        ViewEServiceComponent,
        EServiceCategoriesComponent,
        CategoryFormComponent,
    ],
    imports: [
        CommonModule,
        EServicesRoutingModule,
        FuseCardModule,
        MatButtonModule,
        MatDividerModule,
        MatIconModule,
        SharedModule,
        MatStepperModule,
        MatListModule,
    ],
})
export class EServicesModule {}
