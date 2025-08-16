import { Module } from '@nestjs/common';
import { MemberService } from './member.service';
import { MemberController } from './member.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Member } from './entities/member.entity';
import { MemberProfile } from '../../shared/profiles/member.profile';
import { MailService } from 'src/mail/mail.service';
import { Province } from '../province/entities/province.entity';
import { CloudinaryService } from 'src/shared/cloudinary/cloudinary.service';

@Module({
  imports: [TypeOrmModule.forFeature([Member, Province])],
  controllers: [MemberController],
  providers: [MemberService,MailService, MemberProfile, CloudinaryService],
  exports:[MemberService,MailService]
})
export class MemberModule {}
