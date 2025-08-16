import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Between, Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { Member } from './entities/member.entity';
import { GetMemberDto } from './dto/get-member.dto';
import { BaseService } from '../../shared/repository/base.service';
import { CreateMemberDto } from './dto/create-member.dto';
import * as cloudinary from 'cloudinary';
import { InviteMemberDto } from './dto/invite-member.dto';
import { MailService } from 'src/mail/mail.service';
import { MemberStatus } from 'src/shared/enums/member-status.enum';
import { Province } from '../province/entities/province.entity';
import { GetFilterDto } from 'src/shared/models/get-filter.dto';
import { PagedResultDto } from 'src/shared/models/paged-result.dto';

@Injectable()
export class MemberService extends BaseService<Member, GetMemberDto> {

  protected entityClass = Member;
  protected dtoClass = GetMemberDto;

  constructor(
    @InjectRepository(Member)
    private readonly memberRepository: Repository<Member>,
    @InjectRepository(Province)
  private readonly provinceRepository: Repository<Province>,
    @InjectMapper()
    readonly mapper: Mapper,
    private readonly mailService: MailService
  ) {
    super(memberRepository, mapper);
    cloudinary.v2.config({
      cloud_name: process.env.CLOUD_NAME,
      api_key: process.env.API_KEY,
      api_secret: process.env.API_SECRET,
    });
  }

  async create(createDto: CreateMemberDto): Promise<GetMemberDto> {
    try {
      createDto.membershipNumber = await this.generateMembershipNumber();
      const result = await this.memberRepository.save(createDto);
     await this.attachMediaUrls(result.id, createDto.photoBase64, createDto.proofOfPaymentUrl);
      return this.mapper.map(result, Member, GetMemberDto);
    } catch (exception) {
      throw new Error(exception);
    }
  }

  async createMany(createDtos: CreateMemberDto[]): Promise<GetMemberDto[]> {
    try {
      const membersToSave: Member[] = [];
  
      for (const dto of createDtos) {
        dto.membershipNumber = await this.generateMembershipNumber();
  
        const member = this.memberRepository.create(dto); 
        membersToSave.push(member);
      }
  
      const savedMembers = await this.memberRepository.save(membersToSave);
  
      for (let i = 0; i < savedMembers.length; i++) {
        const member = savedMembers[i];
        const dto = createDtos[i];
  
        await this.attachMediaUrls(member.id, dto.photoBase64, dto.proofOfPaymentUrl);
      }
  
      return this.mapper.mapArray(savedMembers, Member, GetMemberDto);
    } catch (exception) {
      throw new InternalServerErrorException(exception);
    }
  }
  

  async uploadToCloudinary(base64: string, folder: string): Promise<string | null> {
    if (!base64) return null;
    try {
      const result = await cloudinary.v2.uploader.upload(base64, { folder });
      return result.url;
    } catch (exception: any) {
      throw new Error(exception);
    }
  }

  async inviteMember(input: InviteMemberDto): Promise<void> {
    try {
      await this.mailService.InviteMember(input);
    } catch (error) {
      console.log(error)
      throw new InternalServerErrorException(error)
    }
  }

  findByStatus = async (paginationFilters: GetFilterDto): Promise<PagedResultDto<GetMemberDto>> => {
    try {
      const { status, skipCount, maxResultCount } = paginationFilters;
      const res: GetMemberDto[] = await this.mapper.mapArrayAsync(
        await this.memberRepository.find({
          where: { status },
          skip: skipCount ?? 0,
          take: maxResultCount,
          order: { created_at: 'DESC' }
        }),
        Member,
        GetMemberDto,
      );
      const totalCount: number = await this.memberRepository.count();
      return new PagedResultDto(res, totalCount);
    } catch (exception: any) {
      throw new InternalServerErrorException(exception);
    };
  };

  async attachMediaUrls(memberId: string, photoBase64?: string, proofBase64?: string) {
    try {
      const member = await this.memberRepository.findOne({ where: { id: memberId } });
      if (!member) return;
  
      if (photoBase64) {
        const photoUrl = await this.uploadToCloudinary(photoBase64, 'member-images');
        member.photoUrl = photoUrl;
      }
  
      if (proofBase64) {
        const proofUrl = await this.uploadToCloudinary(proofBase64, 'payment-proofs');
        member.proofOfPaymentUrl = proofUrl;
      }
  
      await this.memberRepository.save(member);
  
      this.mailService.sendMembership(
        member.emailAddress,
        member.province,
        member.firstName,
        member.lastName,
        member.membershipNumber,
        member.subregion,
        member.region,
        member.postalCode,
        member.wardNumber,
      );
    } catch (exception: any) {
      throw new Error(exception);
    }
  }
  

  async approve(memberId: string) {
    try {
      const member = await this.memberRepository.findOne({
        where: {
          id: memberId,
        },
      });

      if (member) {
        member.status = MemberStatus.VALID;
        await this.memberRepository.save(member);
      }
    } catch (exception: any) {
      throw new Error(exception);
    }
  }

  async issueVirtualcard(memberId: string) {
    try {
      const member = await this.memberRepository.findOne({
        where: {
          id: memberId,
        },
      });

      if (member) {
        this.mailService.sendMembership(
          member.emailAddress,
          member.province,
          member.firstName,
          member.lastName,
          member.membershipNumber,
          member.subregion,
          member.region,
          member.postalCode,
          member.wardNumber
        );
      }
    } catch (error) {
      throw new Error(error);
    }
  }

  private async generateMembershipNumber(): Promise<string> {
    const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');

    // Count members created today
    const countToday: number = await this.memberRepository.count({
      where: {
        created_at: Between(
          new Date(new Date().setHours(0, 0, 0, 0)),
          new Date(new Date().setHours(23, 59, 59, 999)),
        ),
      },
    })

    const sequence = (countToday + 1).toString().padStart(4, '0');
    return `MEM-${datePart}-${sequence}`;
  }

  async getApprovedMembersProvinceCount(): Promise<{ province: string, count: number }[]> {
    try {
      const provinces: Province[] = await this.provinceRepository.find();
  
      const memberCounts = await this.memberRepository
        .createQueryBuilder('member')
        .select('member.province', 'province')
        .addSelect('COUNT(member.id)', 'count')
        .where('member.status = :status', { status: MemberStatus.VALID })
        .groupBy('member.province')
        .getRawMany();

      const countMap = new Map<string, number>();
      memberCounts.forEach(entry => {
        countMap.set(entry.province, parseInt(entry.count, 10));
      });
  
      return provinces.map((province: Province) => ({
        province: province.name,
        count: countMap.get(province.name) || 0
      }));
    } catch (error) {
      throw new Error(`Failed to get members per province: ${error.message}`);
    }
  }

  async getGenderDistribution(): Promise<{ gender: string; count: number }[]> {
    try {
      const result = await this.memberRepository
        .createQueryBuilder('member')
        .select('member.gender', 'gender')
        .addSelect('COUNT(*)', 'count')
        .groupBy('member.gender')
        .getRawMany();
  
      return result.map(r => ({
        gender: r.gender || 'Unspecified',
        count: Number(r.count),
      }));
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }
  async getApprovedMembersSubregionCount(): Promise<{ province: string; subregion: string; count: number }[]> {
    try {
      const result = await this.memberRepository
        .createQueryBuilder('member')
        .select('member.province', 'province')
        .addSelect('member.subregion', 'subregion')
        .addSelect('COUNT(member.id)', 'count')
        .where('member.status = :status', { status: MemberStatus.VALID })
        .groupBy('member.province')
        .addGroupBy('member.subregion')
        .getRawMany();
  
      return result.map(r => ({
        province: r.province,
        subregion: r.subregion,
        count: parseInt(r.count, 10)
      }));
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch approved member counts per municipality');
    }
  }
  
}
