import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { AutomapperModule } from '@automapper/nestjs';
import { classes } from '@automapper/classes';
import { RoleModule } from './models/role/role.module';
import { UserModule } from './models/user/user.module';
import { typeOrmAsyncConfig } from './config/typeorm.config';
import { GenerateCrudsController } from './shared/models/generate-cruds/controller/generate-cruds.controller';
import { AuthModule } from './auth/auth.module';
import { BranchModule } from './models/branch/branch.module';
import { ProvinceModule } from './models/province/province.module';
import { MemberModule } from './models/member/member.module';
import { PaymentModule } from './models/payment/payment.module';
import { MailModule } from './mail/mail.module';
import { RegionModule } from './models/region/region.module';
import { VotingDistrictModule } from './models/voting-district/voting-district.module';
import { WardModule } from './models/ward/ward.module';
import { IncidentModule } from './models/incident/incident.module';
import { UploadModule } from './models/upload/upload.module';
import { SeedingService } from './shared/data/seeding.service';
import { BillModule } from './models/bill/bill.module';
import { BillingTypeModule } from './models/billing-type/billing-type.module';
import { EserviceModule } from './models/eservice/eservice.module';
import { HouseHoldOccupantModule } from './models/house-hold-occupant/house-hold-occupant.module';
import { IndigentModule } from './models/indigent/indigent.module';
import { SupportingDocumentModule } from './models/supporting-document/supporting-document.module';
import { JwtStrategy } from './auth/strategies/jwt.strategy';
import { JwtModule } from '@nestjs/jwt';
import { SubregionModule } from './models/sub-region/sub-region.module';
import { PartnerModule } from './models/partner/partner.module';
import { HealthController } from './health.controller';
import { EserviceTypeModule } from './models/eservice-type/eservice-type.module';
import { PurchaseEServiceModule } from './models/purchase-e-service/purchase-e-service.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync(typeOrmAsyncConfig),
    AutomapperModule.forRoot({
      strategyInitializer: classes(),
    }),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: {
        expiresIn: process.env.JWT_EXPIRY_TIME,
        issuer: process.env.JWT_ISSUER
      },
    }),
    AuthModule,
    RoleModule,
    UserModule,
    BranchModule,
    ProvinceModule,
    MemberModule,
    PaymentModule,
    MailModule,
    RegionModule,
    WardModule,
    VotingDistrictModule,
    SubregionModule,
    IncidentModule,
    UploadModule,
    // DistrictModule,
    // MunicipalityModule,
    EserviceModule,
    IndigentModule,
    HouseHoldOccupantModule,
    SupportingDocumentModule,
    BillingTypeModule,
    BillModule,
    PartnerModule,
    EserviceTypeModule,
    PurchaseEServiceModule
  ],
  controllers: [AppController, GenerateCrudsController, HealthController],
  providers: [AppService, SeedingService, JwtStrategy,],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly seedingService: SeedingService) {}
 
  async onModuleInit(): Promise<void> {
    await this.seedingService.seedData();
  }
}
