import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { WardService } from './ward.service';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CreateWardDto } from './dto/create-ward.dto';
import { UpdateWardDto } from './dto/update-ward.dto';
import { GetWardDto } from './dto/get-ward.dto';
import { Public } from 'src/auth/decorators/jwt-exception.decorator';

@ApiBearerAuth()
@ApiTags('Ward')
@Controller('ward')
export class WardController {
  constructor(private readonly wardService: WardService) {}

  @Post('create')
  @ApiOkResponse({ type: GetWardDto })
  @ApiOperation({ operationId: 'createWard' })
  create(@Body() dto: CreateWardDto): Promise<GetWardDto> {
    return this.wardService.create(dto);
  }

  @Put('update')
  @ApiOkResponse({ type: GetWardDto })
  @ApiOperation({ operationId: 'updateWard' })
  update(@Body() dto: UpdateWardDto): Promise<GetWardDto> {
    return this.wardService.update(dto);
  }

  @Delete(':id')
  @ApiOkResponse({ type: GetWardDto })
  @ApiOperation({ operationId: 'deleteWard' })
  remove(@Param('id') id: string): Promise<GetWardDto> {
    return this.wardService.remove(id);
  }

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetWardDto })
  @ApiOperation({ operationId: 'findOneWard' })
  findOne(@Param('id') id: string): Promise<GetWardDto> {
    return this.wardService.findOne(id);
  }

  @Public()
  @Get('find-many')
  @ApiOkResponse({ type: GetWardDto, isArray: true })
  @ApiOperation({ operationId: 'findManyWard' })
  findMany(): Promise<GetWardDto[]> {
    return this.wardService.findMany();
  }

  @Get('by-subregion/:subregionId')
  @ApiOkResponse({ type: GetWardDto, isArray: true })
  @ApiOperation({ operationId: 'findBySubregion' })
  findBySubregion(@Param('subregionId') subregionId: string): Promise<GetWardDto[]> {
    return this.wardService.findBySubregion(subregionId);
  }
}
