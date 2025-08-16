import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { Branch } from './entities/branch.entity';
import { GetBranchDto } from './dto/get-branch.dto';
import { BaseService } from '../../shared/repository/base.service';

@Injectable()
export class BranchService extends BaseService<Branch, GetBranchDto> {
  protected entityClass = Branch;
  protected dtoClass = GetBranchDto;

  constructor(
    @InjectRepository(Branch)
    private readonly branchRepository: Repository<Branch>,
    @InjectMapper()
    readonly mapper: Mapper,
  ) {
    super(branchRepository, mapper);
  }
}