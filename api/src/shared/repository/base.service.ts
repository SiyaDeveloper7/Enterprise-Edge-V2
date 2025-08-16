import { BaseRepository } from './base.repository';
import { FindOptionsWhere, Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { Mapper } from '@automapper/core';
import { PagedResultDto } from '../models/paged-result.dto';

/**
 * Base service to be extended by Services that intend to
 * implement basic CRUD operations
 */
export abstract class BaseService<T, GetDto> implements BaseRepository<any> {
  protected abstract entityClass: new () => T;
  protected abstract dtoClass: new () => GetDto;

  constructor(
    protected readonly repository: Repository<any>,
    protected readonly mapper: Mapper,
  ) {}
  async create(createDto: Partial<T>): Promise<GetDto> {
    try {
      const result = await this.repository.save(createDto);
      return this.mapper.map(result, this.entityClass, this.dtoClass);
    } catch (exception) {
      throw new Error(exception);
    }
  }

  async findMany(): Promise<GetDto[]> {
    try {
      const results: T[] = await this.repository.find();
      return this.mapper.mapArray(results, this.entityClass, this.dtoClass);
    } catch (exception: any) {
      throw new Error(exception);
    }
  }

  async findOne(id: string): Promise<GetDto | undefined> {
    try {
      const result: T = await this.repository.findOne({
        where: {
          id: id,
        },
      });
      if (!result) {
        throw new NotFoundException();
      }
      return this.mapper.map(result, this.entityClass, this.dtoClass);
    } catch (exception: any) {
      throw new Error(exception);
    }
  }

  async update(updateDto: Partial<any>): Promise<GetDto | undefined> {
    try {
      const existing: T = await this.repository.findOne({
        where: { id: updateDto.id },
      });

      if (!existing) {
        throw new NotFoundException();
      }

      const toUpdate: any = Object.assign(
        new this.entityClass(),
        existing,
        updateDto,
      );

      const result = await toUpdate.save();
      return this.mapper.map(result, this.entityClass, this.dtoClass);
    } catch (exception: any) {
      throw new Error(exception);
    }
  }

  async remove(id: string): Promise<GetDto> {
    try {
      const existing = await this.repository.findOneBy({ id });

      if (!existing) {
        throw new NotFoundException();
      }

      const result = await existing.remove();
      result.id = id;
      return this.mapper.map(result, this.entityClass, this.dtoClass);
    } catch (exception: any) {
      throw new Error(exception);
    }
  }

  async findManyAndPaginate(
    page: number,
    limit: number,
  ): Promise<PagedResultDto<GetDto>> {
    try {
      const [results, totalCount] = await this.repository.findAndCount({
        skip: (page - 1) * limit,
        take: limit,
      });
      return new PagedResultDto(
        this.mapper.mapArray(results, this.entityClass, this.dtoClass),
        totalCount,
      );
    } catch (exception: any) {
      throw new Error(exception);
    }
  }

  async findBy<K extends keyof T>(property: K, value: T[K]): Promise<T[]> {
    const where: FindOptionsWhere<T> = { [property]: value } as any;
    return this.repository.find({ where });
  }
}
