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
import { SupportingDocumentService } from './supporting-document.service';
import { CreateSupportingDocumentDto } from './dto/create-supporting-document.dto';
import { UpdateSupportingDocumentDto } from './dto/update-supporting-document.dto';
import { GetSupportingDocumentDto } from './dto/get-supporting-document.dto';

@ApiBearerAuth()
@ApiTags('SupportingDocument')
@Controller('supporting-document')
export class SupportingDocumentController {

  constructor(private readonly supportingDocumentService: SupportingDocumentService) {}

  @Post('create')
  @ApiOkResponse({ type: GetSupportingDocumentDto })
  @ApiOperation({ operationId: 'create' })
  create(@Body() createSupportingDocumentDto: CreateSupportingDocumentDto): Promise<GetSupportingDocumentDto> {
    return this.supportingDocumentService.create(createSupportingDocumentDto);
  };

  @Post('create-documents')
  @ApiOperation({ operationId: 'createDocuments' })
  createDocuments(@Body() createSupportingDocumentDto: CreateSupportingDocumentDto[]): Promise<void> {
    return this.supportingDocumentService.createDocuments(createSupportingDocumentDto);
  };

  @Put('update')
  @ApiOkResponse({ type: GetSupportingDocumentDto })
  @ApiOperation({ operationId: 'update' })
  update(@Body() updateSupportingDocumentDto: UpdateSupportingDocumentDto): Promise<GetSupportingDocumentDto> {
    return this.supportingDocumentService.update(updateSupportingDocumentDto);
  };

  @Delete(':id')
  @ApiOkResponse({ type: GetSupportingDocumentDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetSupportingDocumentDto> {
    return this.supportingDocumentService.remove(id);
  };

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetSupportingDocumentDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetSupportingDocumentDto> {
    return this.supportingDocumentService.findOne(id);
  };

  @Get('find-many')
  @ApiOkResponse({ type: GetSupportingDocumentDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(): Promise<GetSupportingDocumentDto[]> {
    return this.supportingDocumentService.findMany();
  };

  @Get('find-many-by-indigent-id/:indigentId')
  @ApiOkResponse({ type: GetSupportingDocumentDto, isArray: true })
  @ApiOperation({ operationId: 'findManyByIndigentId' })
  findManyByIndigentId(@Param('indigentId') indigentId: string): Promise<GetSupportingDocumentDto[]> {
    return this.supportingDocumentService.findManyByIndigentId(indigentId);
  };

  @Get('get/by/userId/:userId')
  @ApiOkResponse({ type: GetSupportingDocumentDto, isArray: true })
  @ApiOperation({ operationId: 'findManyByUserId' })
  findManyByUserId(@Param('userId') userId: string): Promise<GetSupportingDocumentDto[]> {
    return this.supportingDocumentService.findManyByUserId(userId);
  };
};
