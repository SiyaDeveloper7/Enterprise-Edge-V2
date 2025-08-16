import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, OpenAPIObject, SwaggerModule } from '@nestjs/swagger';
import { AuthExceptionGuard } from './shared/guards/auth-exception.guard';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ENVIRONMENTVARIABLES } from './environments/environments.variables';
import * as bodyParser from 'body-parser';
import {json} from "express";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const reflector = app.get(Reflector);

  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );
  app.use(bodyParser.json({ limit: '10mb' }));
  app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));

  app.useGlobalGuards(new AuthExceptionGuard(reflector));
  app.useGlobalInterceptors(new ClassSerializerInterceptor(reflector));

  const configService = app.get(ConfigService);
  const config: Omit<OpenAPIObject, 'paths'> = new DocumentBuilder()
    .setTitle('IFP APP API Documentation')
    .setDescription('The API description')
    .setVersion('1.0')
    .addServer(configService.get<string>(ENVIRONMENTVARIABLES.SERVER_URL))
    .addBearerAuth()
    .build();
  const document: OpenAPIObject = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      tagsSorter: 'alpha',
      operationsSorter: 'alpha',
    },
  });
  app.use(json({ limit: '500mb' }));

  await app.listen(3000);
}
bootstrap();
