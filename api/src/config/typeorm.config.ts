import { TypeOrmModuleAsyncOptions } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';
import { ENVIRONMENTVARIABLES } from '../environments/environments.variables';
import { config } from 'dotenv';
import { DatabaseType } from '../shared/enums/database-type.enum';
config();

export const typeOrmAsyncConfig: TypeOrmModuleAsyncOptions = {
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => ({
    type: DatabaseType.MYSQL,
    host: configService.get(ENVIRONMENTVARIABLES.DATABASE_HOST),
    port: +configService.get(ENVIRONMENTVARIABLES.DATABASE_PORT),
    username: configService.get(ENVIRONMENTVARIABLES.DATABASE_USER),
    password: configService.get(ENVIRONMENTVARIABLES.DATABASE_PASSWORD),
    database: configService.get(ENVIRONMENTVARIABLES.DATABASE_NAME),
    autoLoadEntities: true,
    migrations: [__dirname + '/../database/migrations/*{.ts,.js}'],
    extra: {
      charset: 'utf8mb4_unicode_ci',
    },
    synchronize: false,
    logging: false,
  }),
};

export const typeOrmConfig = new DataSource({
  type: 'mysql',
  host: process.env[ENVIRONMENTVARIABLES.DATABASE_HOST],
  port: parseInt(process.env[ENVIRONMENTVARIABLES.DATABASE_PORT]),
  username: process.env[ENVIRONMENTVARIABLES.DATABASE_USER],
  password: process.env[ENVIRONMENTVARIABLES.DATABASE_PASSWORD],
  database: process.env[ENVIRONMENTVARIABLES.DATABASE_NAME],
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  migrations: [__dirname + '/../database/migrations/*{.ts,.js}'],
  extra: {
    charset: 'utf8mb4_unicode_ci',
  },
  synchronize: false,
  logging: false,
});
