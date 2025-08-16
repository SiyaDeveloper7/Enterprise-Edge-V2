import { 
  Controller, 
  Delete, 
  Get, 
  Post, 
  Put, 
  Param,
  Body
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { BranchService } from './branch.service';
import { CreateBranchDto } from './dto/create-branch.dto';
import { UpdateBranchDto } from './dto/update-branch.dto';
import { GetBranchDto } from './dto/get-branch.dto';

@ApiBearerAuth()
@ApiTags('Branch')
@Controller('branch')
export class BranchController {

  constructor(private readonly branchService: BranchService) {}

  @Post('create')
  @ApiOkResponse({ type: GetBranchDto })
  @ApiOperation({ operationId: 'create' })
  create(@Body() createBranchDto: CreateBranchDto): Promise<GetBranchDto> {
    return this.branchService.create(createBranchDto);
  }

  @Put('update')
  @ApiOkResponse({ type: GetBranchDto })
  @ApiOperation({ operationId: 'update' })
  update(@Body() updateBranchDto: UpdateBranchDto): Promise<GetBranchDto> {
    return this.branchService.update(updateBranchDto);
  }

  @Delete(':id')
  @ApiOkResponse({ type: GetBranchDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetBranchDto> {
    return this.branchService.remove(id);
  }

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetBranchDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetBranchDto> {
    return this.branchService.findOne(id);
  }

  @Get('find-many')
  @ApiOkResponse({ type: GetBranchDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(): Promise<GetBranchDto[]> {
    return this.branchService.findMany();
  }
}