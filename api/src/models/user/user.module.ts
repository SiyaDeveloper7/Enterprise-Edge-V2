import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { UserProfile } from '../../shared/profiles/user.profile';
import { Eservice } from '../eservice/entities/eservice.entity';
import { UserEservicesEservice } from '../eservice/entities/user-eservice.entity';
import { SupportingDocument } from '../supporting-document/entities/supporting-document.entity';
import { S3Service } from 'src/shared/aws/s3.service';
import { EserviceProfile } from 'src/shared/profiles/eservice.profile';

@Module({
  imports: [TypeOrmModule.forFeature([
    User, 
    Eservice,
    UserEservicesEservice,
    SupportingDocument,])],
  controllers: [UserController],
  providers: [UserService, UserProfile, S3Service, EserviceProfile],
  exports: [UserService]
})
export class UserModule {}
