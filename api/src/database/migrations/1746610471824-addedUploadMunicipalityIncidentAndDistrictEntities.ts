import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedUploadMunicipalityIncidentAndDistrictEntities1746610471824 implements MigrationInterface {
    name = 'AddedUploadMunicipalityIncidentAndDistrictEntities1746610471824'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`district\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`provinceId\` varchar(255) NOT NULL, \`name\` varchar(255) NOT NULL, UNIQUE INDEX \`IDX_d9ed355e46edb25f094ad3a646\` (\`name\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`municipality\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`districtId\` varchar(255) NOT NULL, \`name\` varchar(255) NOT NULL, UNIQUE INDEX \`IDX_2b5ccf3ba4eff316a528f74c08\` (\`name\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`incident\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`description\` longtext NOT NULL, \`status\` varchar(255) NOT NULL, \`userId\` varchar(255) NOT NULL, \`municipalityId\` varchar(255) NOT NULL, \`coordinates\` json NOT NULL, \`reference\` varchar(255) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`upload\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`name\` varchar(255) NOT NULL, \`url\` varchar(255) NOT NULL, \`incidentId\` varchar(255) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`user\` ADD \`municipalityId\` varchar(36) NULL`);
        await queryRunner.query(`ALTER TABLE \`district\` ADD CONSTRAINT \`FK_23a21b38208367a242b1dd3a424\` FOREIGN KEY (\`provinceId\`) REFERENCES \`province\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`municipality\` ADD CONSTRAINT \`FK_6c97b0e66208ac052d1be355a1d\` FOREIGN KEY (\`districtId\`) REFERENCES \`district\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`user\` ADD CONSTRAINT \`FK_9e842bb46880bd914d89d678f23\` FOREIGN KEY (\`municipalityId\`) REFERENCES \`municipality\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`incident\` ADD CONSTRAINT \`FK_c743cf0afa64e82b48fa7bf9f9b\` FOREIGN KEY (\`userId\`) REFERENCES \`user\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`incident\` ADD CONSTRAINT \`FK_8811398460f7beea16999b2e189\` FOREIGN KEY (\`municipalityId\`) REFERENCES \`municipality\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`upload\` ADD CONSTRAINT \`FK_b077ccc2afb97640c074d6b9693\` FOREIGN KEY (\`incidentId\`) REFERENCES \`incident\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`upload\` DROP FOREIGN KEY \`FK_b077ccc2afb97640c074d6b9693\``);
        await queryRunner.query(`ALTER TABLE \`incident\` DROP FOREIGN KEY \`FK_8811398460f7beea16999b2e189\``);
        await queryRunner.query(`ALTER TABLE \`incident\` DROP FOREIGN KEY \`FK_c743cf0afa64e82b48fa7bf9f9b\``);
        await queryRunner.query(`ALTER TABLE \`user\` DROP FOREIGN KEY \`FK_9e842bb46880bd914d89d678f23\``);
        await queryRunner.query(`ALTER TABLE \`municipality\` DROP FOREIGN KEY \`FK_6c97b0e66208ac052d1be355a1d\``);
        await queryRunner.query(`ALTER TABLE \`district\` DROP FOREIGN KEY \`FK_23a21b38208367a242b1dd3a424\``);
        await queryRunner.query(`ALTER TABLE \`user\` DROP COLUMN \`municipalityId\``);
        await queryRunner.query(`DROP TABLE \`upload\``);
        await queryRunner.query(`DROP TABLE \`incident\``);
        await queryRunner.query(`DROP INDEX \`IDX_2b5ccf3ba4eff316a528f74c08\` ON \`municipality\``);
        await queryRunner.query(`DROP TABLE \`municipality\``);
        await queryRunner.query(`DROP INDEX \`IDX_d9ed355e46edb25f094ad3a646\` ON \`district\``);
        await queryRunner.query(`DROP TABLE \`district\``);
    }

}
