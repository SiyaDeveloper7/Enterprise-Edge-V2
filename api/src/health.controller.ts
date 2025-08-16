import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Public } from './shared/decorators/auth-exception.decorator';

@Controller('health')
@ApiTags('App Health')
export class HealthController {
    @Public()
    @Get()
    healthCheck() {
        return 'OK';
    }
}