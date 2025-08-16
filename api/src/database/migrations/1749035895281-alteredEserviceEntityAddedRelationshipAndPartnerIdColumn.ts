import { MigrationInterface, QueryRunner } from "typeorm";

export class AlteredEserviceEntityAddedRelationshipAndPartnerIdColumn1749035895281 implements MigrationInterface {
    name = 'AlteredEserviceEntityAddedRelationshipAndPartnerIdColumn1749035895281'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`eservice\` ADD \`partnerId\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`eservice\` ADD CONSTRAINT \`FK_0400a6edd85b4ea52ffe38c2048\` FOREIGN KEY (\`partnerId\`) REFERENCES \`partner\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`eservice\` DROP FOREIGN KEY \`FK_0400a6edd85b4ea52ffe38c2048\``);
        await queryRunner.query(`ALTER TABLE \`eservice\` DROP COLUMN \`partnerId\``);
    }

}
