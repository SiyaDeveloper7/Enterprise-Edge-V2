/**
 * interface defining the CRUD operations
 */
export interface BaseRepository<T> {
  create(createDto: any): Promise<T>;
  findMany(): Promise<T[]>;
  findOne(id: string): Promise<T | undefined>;
  update(updateDto: Partial<T>): Promise<T | undefined>;
  remove(id: string): Promise<T>;
}
