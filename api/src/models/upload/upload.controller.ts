import { 
  Controller, 
  Delete, 
  Get, 
  Post, 
  Put, 
  Param, 
  Body,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiConsumes,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { UploadService } from './upload.service';
import { CreateUploadDto } from './dto/create-upload.dto';
import { UpdateUploadDto } from './dto/update-upload.dto';
import { GetUploadDto } from './dto/get-upload.dto';
import { GetUploadFilterDto } from './dto/get-upload-filter.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { IncidentImageUploadDto } from './dto/incident-image-upload.dto';

@ApiBearerAuth()
@ApiTags('Upload')
@Controller('upload')
export class UploadController {

  constructor(private readonly uploadService: UploadService) {}

  @Post('create')
  @ApiOkResponse({ type: GetUploadDto })
  @ApiOperation({ operationId: 'create' })
  create(@Body() createUploadDto: CreateUploadDto): Promise<GetUploadDto> {
    return this.uploadService.create(createUploadDto);
  };

  @Put('update')
  @ApiOkResponse({ type: GetUploadDto })
  @ApiOperation({ operationId: 'update' })
  update(@Body() updateUploadDto: UpdateUploadDto): Promise<GetUploadDto> {
    return this.uploadService.update(updateUploadDto);
  };

  @Delete(':id')
  @ApiOkResponse({ type: GetUploadDto })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<GetUploadDto> {
    return this.uploadService.remove(id);
  };

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: GetUploadDto })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<GetUploadDto> {
    return this.uploadService.findOne(id);
  };

  @Get('find-many')
  @ApiOkResponse({ type: GetUploadDto, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(@Query() params: GetUploadFilterDto): Promise<GetUploadDto[]> {
    return this.uploadService.findMany(params);
  };

  @Post('upload-incident-images')
  @ApiOkResponse({ type: 'number'})
  @UseInterceptors(FileInterceptor('files'))
  @ApiConsumes('multipart/form-data')
  async  uploadFile(@Body() upload: IncidentImageUploadDto): Promise<number> {
    return await  this.uploadService.uploadIncidentImages(upload);
  }

};