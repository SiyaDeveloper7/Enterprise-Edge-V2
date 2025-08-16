import { NgModule, ModuleWithProviders, SkipSelf, Optional } from '@angular/core';
import { Configuration } from './configuration';
import { HttpClient } from '@angular/common/http';

import { AppHealthService } from './api/appHealth.service';
import { AuthService } from './api/auth.service';
import { BillService } from './api/bill.service';
import { BillingTypeService } from './api/billingType.service';
import { BranchService } from './api/branch.service';
import { DefaultService } from './api/default.service';
import { EserviceService } from './api/eservice.service';
import { EserviceTypeService } from './api/eserviceType.service';
import { GenerateCrudsService } from './api/generateCruds.service';
import { HouseHoldOccupantService } from './api/houseHoldOccupant.service';
import { IncidentService } from './api/incident.service';
import { IndigentService } from './api/indigent.service';
import { MemberService } from './api/member.service';
import { PartnerService } from './api/partner.service';
import { PaymentService } from './api/payment.service';
import { ProvinceService } from './api/province.service';
import { PurchaseEServiceService } from './api/purchaseEService.service';
import { RegionService } from './api/region.service';
import { RoleService } from './api/role.service';
import { SubregionService } from './api/subregion.service';
import { SupportingDocumentService } from './api/supportingDocument.service';
import { UploadService } from './api/upload.service';
import { UserService } from './api/user.service';
import { VotingDistrictService } from './api/votingDistrict.service';
import { WardService } from './api/ward.service';

@NgModule({
  imports:      [],
  declarations: [],
  exports:      [],
  providers: []
})
export class ApiModule {
    public static forRoot(configurationFactory: () => Configuration): ModuleWithProviders<ApiModule> {
        return {
            ngModule: ApiModule,
            providers: [ { provide: Configuration, useFactory: configurationFactory } ]
        };
    }

    constructor( @Optional() @SkipSelf() parentModule: ApiModule,
                 @Optional() http: HttpClient) {
        if (parentModule) {
            throw new Error('ApiModule is already loaded. Import in your base AppModule only.');
        }
        if (!http) {
            throw new Error('You need to import the HttpClientModule in your AppModule! \n' +
            'See also https://github.com/angular/angular/issues/20575');
        }
    }
}
