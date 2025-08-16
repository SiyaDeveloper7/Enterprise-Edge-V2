import { Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { User } from './entities/user.entity';
import { GetUserDto, GetUserWithEServiceDto } from './dto/get-user.dto';
import { BaseService } from '../../shared/repository/base.service';
import { CreateUserDto } from './dto/create-user.dto';
import { AuthCredentialsDto } from '../../auth/dto/auth-credentials.dto';
import { LoginResponseDto } from '../../auth/dto/login-response.dto';
import { UserType } from '../../shared/enums/user-type.enum';
import { PagedResultDto } from '../../shared/models/paged-result.dto';
import * as bcrypt from 'bcryptjs';
import { UpdateUserDto } from './dto/update-user.dto';
import { GetUserFilterDto } from './dto/get-user-filter.dto';
import { GetEserviceDto } from '../eservice/dto/get-eservice.dto';
import { Eservice } from '../eservice/entities/eservice.entity';
import { UserEservicesEservice } from '../eservice/entities/user-eservice.entity';
import { SupportingDocument } from '../supporting-document/entities/supporting-document.entity';
import { CreateEServiceApplicationDto } from './dto/create-e-service-application.dto';
import { S3Service } from 'src/shared/aws/s3.service';

@Injectable()
export class UserService extends BaseService<User, GetUserDto> {
  protected entityClass = User;
  protected dtoClass = GetUserDto;
  private readonly logger = new Logger(UserService.name);


  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Eservice)
    private readonly eServiceRepository: Repository<Eservice>,
    @InjectRepository(UserEservicesEservice)
    private readonly userEServiceRepository: Repository<UserEservicesEservice>,
    @InjectRepository(SupportingDocument)
    private readonly supportingDocumentRepository: Repository<SupportingDocument>,
    private readonly s3Service: S3Service,
    @InjectRepository(Eservice)
    private readonly eserviceRepository: Repository<Eservice>,
    @InjectMapper()
    readonly mapper: Mapper,
  ) {
    super(userRepository, mapper);
  }

  create = async (createUserDto: CreateUserDto): Promise<GetUserDto> => {
    try {
      const newUser: User = this.userRepository.create(createUserDto);
      newUser.salt = await bcrypt.genSalt();
      newUser.password = await bcrypt.hash(createUserDto.password ?? this.generateRandomPassword(), newUser.salt);
      const result: User = await this.userRepository.save(newUser);
      return this.mapper.map(
        result,
        User,
        GetUserDto
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  async findManyPaginated(
    page: number,
    limit: number,
  ): Promise<PagedResultDto<GetUserDto>> {
    try {
      const [users, totalCount] = await this.userRepository.findAndCount({
        skip: (page - 1) * limit,
        take: limit,
        where: {
          type: UserType.USER,
        },
      });

      return new PagedResultDto(
        this.mapper.mapArray(users, User, GetUserDto),
        totalCount,
      );
    } catch (exception: any) {
      throw new Error(exception);
    }
  }

  // async findMany(): Promise<GetUserDto[]> {
  //   try {
  //     const users = await this.userRepository.find({
  //       relations: ['role'],
  //     });
  
  //     this.logger.log(`Found ${users.length} users`);
  
  //     return this.mapper.mapArray(users, User, GetUserDto);
  //   } catch (error: any) {
  //     this.logger.error(error.message || error);
  //     throw new InternalServerErrorException(error);
  //   }
  // }

  findOne = async (id: string): Promise<GetUserDto> => {
    try {
      const result: User = await this.userRepository.findOneBy({id});
      return this.mapper.map(
        result,
        User,
        GetUserDto,
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  findOneByEmail = async (emailAddress: string): Promise<User> => {
    try {
      return await this.userRepository.findOne({
        where: { emailAddress },
        relations: ['subregion']
      });
    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException();
    };
  };

  findMany = async (params?: GetUserFilterDto): Promise<GetUserDto[]> => {
    try {
      const { getRole, getSubregion, getIncidentReports, isActive } = params;
      const query = this.userRepository.createQueryBuilder('user')
      .where('user.isActive = :isActive', { isActive });
      if(getRole) query.leftJoinAndSelect('user.role', 'role');
      if(getIncidentReports) query.leftJoinAndSelect('user.incidents', 'incidents');
      if(getSubregion) query.leftJoinAndSelect('user.subregion', 'subregion');
      const results: User[] = await query.getMany();
      return this.mapper.mapArray(
        results,
        User,
        GetUserDto,
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  update = async (updateUserDto: UpdateUserDto): Promise<GetUserDto> => {
    try {
      const existing: User = await this.userRepository.findOne({
        where: { id: updateUserDto.id },
      });
      if(!existing) throw new NotFoundException();
      const toUpdate: User = Object.assign(new User, existing, updateUserDto);
      const result: User = await toUpdate.save();
      return this.mapper.map(
        result,
        User,
        GetUserDto,
      );
    } catch (error: any) {
      this.logger.error(error);
      throw new InternalServerErrorException(error);
    };
  };

  eServiceApplication = async (
    eServiceApplication: CreateEServiceApplicationDto,
  ): Promise<GetUserWithEServiceDto> => {
    try {
      const { userId, eserviceId, supportingDocuments } = eServiceApplication;
      let user: User = await this.userRepository.findOne({
        where: {
          id: userId,
        },
        relations: ['eservices']
      });

      let eservice: Eservice = await this.eserviceRepository.findOne({
        where: {
          id: eserviceId,
        }
      });

      let userEservice: UserEservicesEservice = await this.userEServiceRepository.findOne({
          where: {
            userId,
            eserviceId,
        }
      });

      if (!userEservice) {
        userEservice = await this.userEServiceRepository.save({
            user,
          eservice,
        });
      }

      if (!user || !userEservice) {
        throw new InternalServerErrorException();
      }

      const documents: SupportingDocument[] = [];
      for (const doc of supportingDocuments) {
        if (doc.document) {
          const buffer: Buffer = Buffer.from(doc.document, 'base64');
          // const url: string = await this.s3Service.uploadFile(
          //     buffer,
          //     doc.name,
          // );
          doc.document = null; //??
          const document: SupportingDocument = await this.supportingDocumentRepository.save(doc);
          // document.url = url;
          document.userEservicesEserviceId = userEservice.id;
          await this.supportingDocumentRepository.save(document);
          documents.push(document);
        }
      }
      const service: UserEservicesEservice = await this.userEServiceRepository.save({
          userId: user.id,
          eserviceId: eserviceId,
          supportingDocuments: documents,
      });
      user.eservices ? user.eservices.push(service) : [service];
      user = await user.save();
      return this.mapper.map(
          user,
          User,
          GetUserDto
      );
    } catch (exception: any) {
      console.log(exception);
      throw new InternalServerErrorException(exception);
    }
  };

  getMaspalaUsersWithEServices = async (
    subregionId: string,
  ): Promise<GetUserWithEServiceDto[]> => {
    try {
      const users: User[] = await this.userRepository
        .createQueryBuilder('user')
        .where('user.subregionId = :subregionId', { subregionId })
        .leftJoinAndSelect('user.eservices', 'eservice')
        .andWhere('eservice.id IS NOT NULL')
        .getMany();
      let eservices: GetEserviceDto[] = [];
      const eservicesWithUser: GetUserWithEServiceDto[] = [];
      for (const user of users) {
        eservices = [];
        for (const service of user.eservices) {
          const eService: Eservice = await this.eServiceRepository.findOne({
            where: {
              id: service.eserviceId,
            },
          });
          const eserviceDto: GetEserviceDto = this.mapper.map(
            eService,
            Eservice,
            GetEserviceDto
          );
          eservicesWithUser.push(
          // {
          //   ...user,
          //   eservices: eservices
          // }
          )
          eservices.push(eserviceDto);
        }
      }
      return eservicesWithUser;
    } catch (exception: any) {
      console.log(exception)
      throw new InternalServerErrorException(exception);
    }
  };

  private generateRandomPassword = (): string => {
    const length: number = 8;
    const characters: string =
      'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+=:?/-`~,.';
    let password: string = '';
    for (var i = 0, n = characters.length; i < length; ++i) {
      password += characters.charAt(Math.floor(Math.random() * n));
    }
    return password;
  };
}


