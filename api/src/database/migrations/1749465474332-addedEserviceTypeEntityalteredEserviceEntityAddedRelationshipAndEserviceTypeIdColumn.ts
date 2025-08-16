import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedEserviceTypeEntityalteredEserviceEntityAddedRelationshipAndEserviceTypeIdColumn1749465474332 implements MigrationInterface {
    name = 'AddedEserviceTypeEntityalteredEserviceEntityAddedRelationshipAndEserviceTypeIdColumn1749465474332'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`eservice_type\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`name\` varchar(255) NOT NULL, \`description\` text NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`eservice\` ADD \`eserviceTypeId\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`eservice\` ADD CONSTRAINT \`FK_c967107cf3ee9a1d77562ca2125\` FOREIGN KEY (\`eserviceTypeId\`) REFERENCES \`eservice_type\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`eservice\` DROP FOREIGN KEY \`FK_c967107cf3ee9a1d77562ca2125\``);
        await queryRunner.query(`ALTER TABLE \`eservice\` DROP COLUMN \`eserviceTypeId\``);
        await queryRunner.query(`DROP TABLE \`eservice_type\``);
    }

}
