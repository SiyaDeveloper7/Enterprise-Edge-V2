import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { VotingDistrictService } from './voting-district.service';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CreateVotingDistrictDto } from './dto/create-voting-district.dto';
import { UpdateVotingDistrictDto } from './dto/update-voting-district.dto';
import { GetVotingDistrictDto } from './dto/get-voting-district.dto';
import { Public } from 'src/auth/decorators/jwt-exception.decorator';

@ApiBearerAuth()
@ApiTags('Voting District')
@Controller('voting-district')
export class VotingDistrictController {
  constructor(private readonly votingDistrictService: VotingDistrictService) {}

  @Post('create')
  @ApiOkResponse({ type: GetVotingDistrictDto })
  @ApiOperation({ operationId: 'createVotingDistrict' })
  create(@Body() dto: CreateVotingDistrictDto): Promise<GetVotingDistrictDto> {
    return this.votingDistrictService.create(dto);
  }

  @Put('update')
  @ApiOkResponse({ type: GetVotingDistrictDto })
  @ApiOperation({ operationId: 'updateVotingDistrict' })
  update(@Body() dto: UpdateVotingDistrictDto): Promise<GetVotingDistrictDto> {
    return this.votingDistrictService.update(dto);
  }

  @Delete(':id')
  @ApiOkResponse({ type: GetVotingDistrictDto })
  @ApiOperation({ operationId: 'deleteVotingDistrict' })
  remove(@Param('id') id: string): Promise<GetVotingDistrictDto> {
    return this.votingDistrictService.remove(id);
  }

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetVotingDistrictDto })
  @ApiOperation({ operationId: 'findOneVotingDistrict' })
  findOne(@Param('id') id: string): Promise<GetVotingDistrictDto> {
    return this.votingDistrictService.findOne(id);
  }

  @Public()
  @Get('find-many')
  @ApiOkResponse({ type: GetVotingDistrictDto, isArray: true })
  @ApiOperation({ operationId: 'findManyVotingDistrict' })
  findMany(): Promise<GetVotingDistrictDto[]> {
    return this.votingDistrictService.findMany();
  }

  @Get('by-ward/:wardId')
  @ApiOkResponse({ type: GetVotingDistrictDto, isArray: true })
  @ApiOperation({ operationId: 'findByWard' })
  findByWard(@Param('wardId') wardId: string): Promise<GetVotingDistrictDto[]> {
    return this.votingDistrictService.findByWard(wardId);
  }
}
