import {
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Param,
  Body,
  Patch,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { MemberService } from './member.service';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { GetMemberDto } from './dto/get-member.dto';
import { Public } from 'src/shared/decorators/auth-exception.decorator';
import { InviteMemberDto } from './dto/invite-member.dto';
import { ApiPaginatedResponse } from 'src/shared/decorators/api-paginated-response.decorator';
import { GetFilterDto } from 'src/shared/models/get-filter.dto';
import { PagedResultDto } from 'src/shared/models/paged-result.dto';

@ApiBearerAuth()
@ApiTags('Member')
@Controller('member')
export class MemberController {
  constructor(private readonly memberService: MemberService) { }

  @Public()
  @Post('create')
  @ApiOkResponse({ type: GetMemberDto })
  @ApiOperation({ operationId: 'create' })
  create(
    @Body() createMemberDto: CreateMemberDto,
  ): Promise<GetMemberDto> {
    return this.memberService.create(createMemberDto);
  }

  @Post('invite-member')
  @ApiOkResponse()
  @ApiOperation({ operationId: 'inviteMember' })
  inviteMember(
    @Body() input: InviteMemberDto
  ): Promise<void> {
    return this.memberService.inviteMember(input);
  }

  @Put('update')
  @ApiOkResponse({ type: GetMemberDto })
  @ApiOperation({ operationId: 'update' })
  update(@Body() updateMemberDto: UpdateMemberDto): Promise<GetMemberDto> {
    return this.memberService.update(updateMemberDto);
  }

  @Delete(':id')
  @ApiOkResponse({ type: GetMemberDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetMemberDto> {
    return this.memberService.remove(id);
  }

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetMemberDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetMemberDto> {
    return this.memberService.findOne(id);
  }

  @Get('find-many')
  @ApiOkResponse({ type: GetMemberDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(): Promise<GetMemberDto[]> {
    return this.memberService.findMany();
  }

  @Get('status')
  @ApiPaginatedResponse(GetMemberDto)
  @ApiOkResponse({ type: GetMemberDto, isArray: true })
  @ApiOperation({ operationId: 'findByStatus' })
  findByStatus(@Query() paginationFilters: GetFilterDto): Promise<PagedResultDto<GetMemberDto>> {
    return this.memberService.findByStatus(paginationFilters);
  }

  @Patch('approve/:id')
  @ApiOperation({ operationId: 'approve' })
  async approve(@Param('id') id: string): Promise<void> {
    return this.memberService.approve(id);
  }

  @Post('issue/virtual/card/:id')
  @ApiOperation({ operationId: 'issueVirtualCard' })
  async issueVirtualCard(@Param('id') id: string): Promise<void> {
    return this.memberService.issueVirtualcard(id);
  }

  @Get('approved/province-count')
  @ApiOperation({ operationId: 'approvedProvinceCount' })
  async getApprovedMembersProvinceCount() {
    return this.memberService.getApprovedMembersProvinceCount();
  }

  @Get('gender/distribution')
  @ApiOperation({ operationId: 'genderDistribution' })
  async getGenderDistribution() {
    return this.memberService.getGenderDistribution();
  }

  @Get('approved/municipality-count')
  @ApiOperation({ operationId: 'approvedSubregionCount' })
  getApprovedMembersMunicipalityCount() {
    return this.memberService.getApprovedMembersSubregionCount();
  }

  @Public()
  @Post('bulk-create')
  @ApiOkResponse({ type: GetMemberDto, isArray: true })
  @ApiOperation({ operationId: 'bulk-create' })
  @ApiBody({ type: [CreateMemberDto] })
  async createMany(@Body() createDtos: CreateMemberDto[]) {
    return this.memberService.createMany(createDtos);
  }
}
