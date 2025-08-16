import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { CreateEntityDto, EntityField } from '../dto/create-entity.dto';
import { Public } from '../../../decorators/auth-exception.decorator';
import * as fs from 'fs-extra';

/**
 * This is used from swagger to generate CRUDS, after running this,
 * the only thing you need to do is importing the generated module to the app module,
 * generate and run migrations
 * For Dev purposes
 */
@Controller('generate-cruds')
@ApiTags('Generate Cruds')
export class GenerateCrudsController {
  @Post()
  @Public()
  @ApiOperation({ summary: 'Create entity based on provided fields' })
  @ApiBody({ type: CreateEntityDto })
  async createEntity(@Body() createEntityDto: CreateEntityDto) {
    const { fields, entityName } = createEntityDto;

    const fileNameArg: string = entityName.toLowerCase(); //file or entity name that came as argument
    let fileName: string = this.toCamelCase(fileNameArg + 'Controller'); //file name camel cased, to be used for controller or service declaration
    const starter: string = fileName[0];
    fileName = fileName.replace(fileName[0], starter.toUpperCase());
    const serviceNameVar: string = this.toCamelCase(fileNameArg + '_service');
    const serviceName: string = fileName.replace('Controller', 'Service');
    const apiTag: string = fileName.replace('Controller', '');

    //DTOs
    const createVAr = `create${apiTag}Dto`; //variable
    const createModel = `Create${apiTag}Dto`; //Model
    const updateVAr = `update${apiTag}Dto`;
    const updateModel = `Update${apiTag}Dto`;
    const getModel = `Get${apiTag}Dto`;

    //Do Generate
    await this.generateDtos(
      fileNameArg,
      createModel,
      updateModel,
      getModel,
      fields,
    );
    await this.generateController(
      fileNameArg,
      serviceName,
      createModel,
      updateModel,
      getModel,
      apiTag,
      fileName,
      serviceNameVar,
      createVAr,
      updateVAr,
    );
    await this.generateService(fileNameArg, apiTag, getModel, serviceName);
    await this.generateEntity(fileNameArg, apiTag, fields);
    await this.generateModule(fileNameArg, apiTag);
    await this.generateProfile(fileNameArg, getModel, apiTag);
    return {
      message: 'Entity and DTOs generated successfully',
      fields,
    };
  }

  async generateController(
    fileNameArg: string,
    serviceName: string,
    createModel: string,
    updateModel: string,
    getModel: string,
    apiTag: string,
    fileName: string,
    serviceNameVar: string,
    createVAr: string,
    updateVAr: string,
  ): Promise<void> {
    const controllerPath = `src/models/${fileNameArg}/${fileNameArg}.controller.ts`;
    const fileContent = `import { 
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
import { ${serviceName} } from './${fileNameArg}.service';
import { ${createModel} } from './dto/create-${fileNameArg}.dto';
import { ${updateModel} } from './dto/update-${fileNameArg}.dto';
import { ${getModel} } from './dto/get-${fileNameArg}.dto';

@ApiBearerAuth()
@ApiTags('${apiTag}')
@Controller('${fileNameArg}')
export class ${fileName} {

  constructor(private readonly ${serviceNameVar}: ${serviceName}) {}

  @Post('create')
  @ApiOkResponse({ type: ${getModel} })
  @ApiOperation({ operationId: 'create' })
  create(@Body() ${createVAr}: ${createModel}): Promise<${getModel}> {
    return this.${serviceNameVar}.create(${createVAr});
  };

  @Put('update')
  @ApiOkResponse({ type: ${getModel} })
  @ApiOperation({ operationId: 'update' })
  update(@Body() ${updateVAr}: ${updateModel}): Promise<${getModel}> {
    return this.${serviceNameVar}.update(${updateVAr});
  };

  @Delete(':id')
  @ApiOkResponse({ type: ${getModel} })
  @ApiOperation({ operationId: 'delete' })
  remove(@Param('id') id: string): Promise<${getModel}> {
    return this.${serviceNameVar}.remove(id);
  };

  @Get('find-by-id/:id')
  @ApiOkResponse({ type: ${getModel} })
  @ApiOperation({ operationId: 'findOne' })
  findOne(@Param('id') id: string): Promise<${getModel}> {
    return this.${serviceNameVar}.findOne(id);
  };

  @Get('find-many')
  @ApiOkResponse({ type: ${getModel}, isArray: true })
  @ApiOperation({ operationId: 'findMany' })
  findMany(): Promise<${getModel}[]> {
    return this.${serviceNameVar}.findMany();
  };
};`;

    try {
      await fs.outputFile(controllerPath, fileContent, 'utf8');
      console.log('Controller Created');
    } catch (error) {
      console.error(`Error creating Controller: ${error}`);
    }
  }

  async generateDtos(
    fileNameArg: string,
    createModel: string,
    updateModel: string,
    getModel: string,
    fields: EntityField[],
  ): Promise<void> {
    const createPath = `src/models/${fileNameArg}/dto/create-${fileNameArg}.dto.ts`;
    const updatePath = `src/models/${fileNameArg}/dto/update-${fileNameArg}.dto.ts`;
    const getPath = `src/models/${fileNameArg}/dto/get-${fileNameArg}.dto.ts`;
    const fieldDeclarations = fields
      .map(
        (field) =>
          `@AutoMap()\n  @ApiProperty()\n ${
            field.type === 'string' ? '@IsString()\n' : ''
          } ${field.name}: ${field.type};\n`,
      )
      .join('\n  ');
    const createContent = `import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { AutoMap } from '@automapper/classes';
 
export class ${createModel} {
  ${fieldDeclarations}
}`;

    const updateContent = `import { ${createModel} } from './create-${fileNameArg}.dto';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { AutoMap } from '@automapper/classes';

export class ${updateModel} extends PartialType(${createModel}) {
  @ApiProperty()
  @IsString()
  id: string;
  
  ${fieldDeclarations}
}`;

    const getContent = `import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class ${getModel} {
  ${fieldDeclarations}
}`;

    try {
      await fs.outputFile(createPath, createContent, 'utf8');
      await fs.outputFile(updatePath, updateContent, 'utf8');
      await fs.outputFile(getPath, getContent, 'utf8');
    } catch (error) {
      console.error(`Error creating DTOs: ${error}`);
    }
  }

  async generateService(
    fileNameArg: string,
    apiTag: string,
    getModel: string,
    serviceName: string,
  ): Promise<void> {
    const servicePath = `src/models/${fileNameArg}/${fileNameArg}.service.ts`;
    const serviceContent = `import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { ${apiTag} } from './entities/${fileNameArg}.entity';
import { ${getModel} } from './dto/get-${fileNameArg}.dto';
import { BaseService } from '../../shared/repository/base.service';

@Injectable()
export class ${serviceName} extends BaseService<${apiTag}, ${getModel}> {
  protected entityClass = ${apiTag};
  protected dtoClass = ${getModel};

  constructor(
    @InjectRepository(${apiTag})
    private readonly ${
      apiTag.charAt(0).toLowerCase() + apiTag.substring(1)
    }Repository: Repository<${apiTag}>,
    @InjectMapper()
    readonly mapper: Mapper,
  ) {
    super(${
      apiTag.charAt(0).toLowerCase() + apiTag.substring(1)
    }Repository, mapper);
  }
}`;

    try {
      await fs.outputFile(servicePath, serviceContent, 'utf8');
      console.log('Service Created');
    } catch (error) {
      console.error(`Error creating Service: ${error}`);
    }
  }

  async generateEntity(
    fileNameArg: string,
    apiTag: string,
    fields: EntityField[],
  ): Promise<void> {
    const entityPath = `src/models/${fileNameArg}/entities/${fileNameArg}.entity.ts`;
    const fieldDeclarations = fields
      .map(
        (field) => `@AutoMap()\n  @Column()\n  ${field.name}: ${field.type};\n`,
      )
      .join('\n  ');
    const entityContent = `import { Column, Entity } from 'typeorm';
import { CustomBaseEntity } from '../../../shared/models/custom-base.entity';
import { AutoMap } from '@automapper/classes';

@Entity()
export class ${apiTag} extends CustomBaseEntity {
  ${fieldDeclarations}
}`;

    try {
      await fs.outputFile(entityPath, entityContent, 'utf8');
      console.log('Entity Created');
    } catch (error) {
      console.error(`Error creating Entity: ${error}`);
    }
  }

  async generateModule(fileNameArg: string, apiTag: string): Promise<void> {
    const modulePath = `src/models/${fileNameArg}/${fileNameArg}.module.ts`;
    const moduleContent = `import { Module } from '@nestjs/common';
import { ${apiTag}Service } from './${fileNameArg}.service';
import { ${apiTag}Controller } from './${fileNameArg}.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ${apiTag} } from './entities/${fileNameArg}.entity';
import { ${apiTag}Profile } from '../../shared/profiles/${fileNameArg}.profile';

@Module({
  imports: [
    TypeOrmModule.forFeature([${apiTag}]),
  ],
  controllers: [${apiTag}Controller],
  providers: [${apiTag}Service, ${apiTag}Profile],
})
export class ${apiTag}Module {}`;

    try {
      await fs.outputFile(modulePath, moduleContent, 'utf8');
      console.log('Module Created');
    } catch (error) {
      console.error(`Error creating Module: ${error}`);
    }
  }

  async generateProfile(fileNameArg, getModel, apiTag): Promise<void> {
    const profilePath = `src/shared/profiles/${fileNameArg}.profile.ts`;
    const profileContent = `import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  Mapper,
  MappingProfile,
} from '@automapper/core';
import { ${getModel} } from '../../models/${fileNameArg}/dto/get-${fileNameArg}.dto';
import { ${apiTag} } from '../../models/${fileNameArg}/entities/${fileNameArg}.entity';

@Injectable()
export class ${apiTag}Profile extends AutomapperProfile {

  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper: Mapper): void => {
      createMap(
        mapper,
        ${apiTag},
        ${getModel},
      );
    };
  }
}`;

    try {
      await fs.outputFile(profilePath, profileContent, 'utf8');
      console.log('Profile Created');
    } catch (error) {
      console.error(`Error creating Profile: ${error}`);
    }
  }

  toCamelCase(input: string): string {
    return input.replace(/[-_](.)/g, (_, group1) => group1.toUpperCase());
  }
}
