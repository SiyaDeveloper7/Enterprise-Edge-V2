import { NavigatorScreenParams } from '@react-navigation/native';
import { EServiceModel, LastLevel } from '../models/e-service.model';
import { GovPayCardModel } from '../models/gov-pay-card.model';
import { HandlePaymentModel } from '../models/handle-payment.model';
import {CreatePurchaseEServiceDto, GetEserviceDto, GetEserviceTypeDto, SubCategory} from "../app/core/openapi";

declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList {}
    }
}

export type RootStackParamList = {
    Root: NavigatorScreenParams<RootTabParamList> | undefined;
    Services: undefined | { screen: string; params?: {
        eService?: GetEserviceDto,
        url?: string,
        subCategory?: SubCategory,
        incidentId: string
    } };
    Header: NavigatorScreenParams<HeaderParamList> | undefined;
    TopUp: NavigatorScreenParams<TopUpParamList> | undefined;
    Beneficiaries: NavigatorScreenParams<TopUpParamList> | undefined;
    Success: undefined | { screen: string; params: { message: string } };
    Home: undefined;
    GovPay: undefined | { screen: string; params: { data: any } };
    IndigentIndex:NavigatorScreenParams<IndigentParamList>|undefined;
    Indigent:NavigatorScreenParams<IndigentParamList>|undefined;
    Statement: undefined | { screen: string; params: { data: any } };
}

export type RootTabParamList = {
    Home: undefined;
    EServices: undefined;
    Profile: undefined;
    Wallet: undefined;
    gov_pay:undefined;
    Statements:undefined;
}

export type HeaderParamList = {
    Notifications: undefined;
    Account: undefined;
    MainProfile: undefined;
};

export type EServicesParamList = {
    Details: { eService: GetEserviceDto };
    ServiceType: { serviceType: GetEserviceTypeDto };
    EServiceScreen: { partnerId: string; eserviceTypeId: string };
    HandleEServicePayment: { data: CreatePurchaseEServiceDto };
    WebView: { url: string; service: GetEserviceDto };
    Application: { subCategory: SubCategory };
    Incidents: undefined;
    ReportIncident: undefined;
    TrackIncident: { incidentId: string };
    RegisterToVote: undefined;
    CheckVotingStation: undefined;
    VotingStationResult: undefined;
    CheckCreditScore: undefined;
    ApplyTaxiRelief: undefined;
    RenewVehicleLicence: undefined;
    ApplyForLoan: undefined;
}

export type TopUpParamList = {
    ToUpInfo: undefined;
    BeneficiaryInfo: undefined;
    Done: { message: string };
};

export type SuccessParamList = {
    Done: { message: string };
};

export type GovPayParamList = {
   SecondLevelCards:{ data: GovPayCardModel[] };
   PayBill:{ data: GovPayCardModel };
   Confirmation:{data:{reference:string, amount?:number, govPayModel?:GovPayCardModel}}
   HandlePayment: {data:HandlePaymentModel };
}

export type IndigentParamList = {
    Demographics: undefined;
    SpouseInfo: undefined;
    HouseholdOccupants: undefined;
    SupportingDocuments: undefined;
};

export type StatementParamList = {
    BillList: undefined|  { screen: string; params: { data: any } };
};
