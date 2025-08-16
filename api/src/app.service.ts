import {
  Injectable,
  InternalServerErrorException,
  OnModuleInit,
} from '@nestjs/common';
import { RoleService } from './models/role/role.service';
import { ProvinceService } from './models/province/province.service';

@Injectable()
export class AppService implements OnModuleInit {
  constructor(
    private readonly roleService: RoleService,
    private readonly provinceService: ProvinceService,
  ) {}
  onModuleInit() {
  }
  
  getHello(): string {
    return 'Hello World!';
  }
}
