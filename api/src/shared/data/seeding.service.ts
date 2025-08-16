import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ProvinceService } from "../../models/province/province.service";
import { GetProvinceDto } from '../../models/province/dto/get-province.dto';
import { ProvinceEnum } from '../enums/province.enum';
import { CreateProvinceDto } from '../../models/province/dto/create-province.dto';
import { RoleService } from '../../models/role/role.service';
import { CreateRoleDto } from '../../models/role/dto/create-role.dto';
import { GetRoleDto } from '../../models/role/dto/get-role.dto';
import { GeneralRolesEnum } from '../enums/general-roles.enum';
import { SubregionService } from 'src/models/sub-region/sub-region.service';
import { RegionService } from 'src/models/region/region.service';
import { UserService } from 'src/models/user/user.service';
import { GetRegionDto } from 'src/models/region/dto/get-region.dto';
import { CreateRegionDto } from 'src/models/region/dto/create-region.dto';
import { GetSubregionDto } from 'src/models/sub-region/dto/get-sub-region.dto';
import { CreateSubregionDto } from 'src/models/sub-region/dto/create-sub-region.dto';
import { CreateUserDto } from 'src/models/user/dto/create-user.dto';
import { User } from 'src/models/user/entities/user.entity';
 
@Injectable()
export class SeedingService {
    constructor(
        private provinceService: ProvinceService,
        private roleService: RoleService,
        private userService: UserService,
        private regionService: RegionService,
        private subregionService: SubregionService,
    ) {}
 
    async seedData(): Promise<void> {
        await this.seedProvinces();
        await this.seedRoles();
        const subregionId: string = await this.seedRegionAndSubregion();
        await this.seedUser(subregionId);
    }
 
    private async seedProvinces(): Promise<void> {
        try {
            const provinces: GetProvinceDto[] = await this.provinceService.findMany();
            if (provinces.length == 0) {
                const provinceValues = Object.values(ProvinceEnum);
                for (const provinceValue of provinceValues) {
                    const createProvinceDto: CreateProvinceDto = {
                        name: provinceValue,
                    };
                    this.provinceService.create(createProvinceDto);
                }
            }
        } catch (exception: any) {
            throw new InternalServerErrorException(exception);
        }
    }


    private seedRoles = async (): Promise<void> => {
        const existingRoles: GetRoleDto[] = await this.roleService.findMany();
        if (existingRoles.length > 0) return;
        const newRoles: CreateRoleDto[] = [
            { name: GeneralRolesEnum.ADMIN },
            { name: GeneralRolesEnum.MEMBER },
        ];
        for(const role of newRoles) {
            this.roleService.create(role);
        }
    };

    private async seedRegionAndSubregion(): Promise<string> {
        try {
            const provinces: GetProvinceDto[] = await this.provinceService.findMany();
            if (provinces.length === 0) throw new Error('No provinces found');

            const province: GetProvinceDto = provinces[0]; 
            const regions: GetRegionDto[] = await this.regionService.findMany();
            let regionId: string;

            if (regions.length === 0) {
                const region: GetRegionDto = await this.regionService.create({
                    name: 'Default Region',
                    provinceId: province.id,
                } as CreateRegionDto);
                regionId = region.id;
            } else {
                regionId = regions[0].id;
            }

            const subregions: GetSubregionDto[] = await this.subregionService.findByRegion(regionId);
            if (subregions.length === 0) {
                const subregion: GetSubregionDto = await this.subregionService.create({
                    name: 'Default Subregion',
                    regionId,
                } as CreateSubregionDto);
                return subregion.id;
            } else {
                return subregions[0].id;
            }
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }

    private async seedUser(subregionId: string): Promise<void> {
        try {
            const existingUser: User = await this.userService.findOneByEmail('john@email.com');
            if (existingUser) return;

            const roles: GetRoleDto[] = await this.roleService.findMany();
            const adminRole: GetRoleDto = roles.find(role => role.name === GeneralRolesEnum.ADMIN);

            const userDto: CreateUserDto = {
                firstName: 'John',
                lastName: 'Doe',
                emailAddress: 'john@email.com',
                phoneNumber: '1234567890',
                subregionId,
                roleId: adminRole?.id,
                password: 'Password@1',
            };

            await this.userService.create(userDto);
            console.log('Default admin user seeded with region & subregion');
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }
}
