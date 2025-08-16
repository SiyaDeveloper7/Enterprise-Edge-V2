import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedPurchaseEServiceEntity1753347773707 implements MigrationInterface {
    name = 'AddedPurchaseEServiceEntity1753347773707'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`purchase_e_service\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`amount\` int NOT NULL, \`itemName\` varchar(255) NOT NULL, \`reference\` varchar(255) NOT NULL, \`userId\` varchar(255) NOT NULL, \`eserviceId\` varchar(255) NOT NULL, \`emailAddress\` varchar(255) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`eservice\` ADD \`websiteUrl\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`eservice\` ADD \`price\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`eservice\` ADD \`benefits\` json NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`purchase_e_service\` ADD CONSTRAINT \`FK_0605c98ff1aac1bcf2987dce392\` FOREIGN KEY (\`userId\`) REFERENCES \`user\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`purchase_e_service\` ADD CONSTRAINT \`FK_70e8cc7d149e267a41afe4e5efb\` FOREIGN KEY (\`eserviceId\`) REFERENCES \`eservice\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`purchase_e_service\` DROP FOREIGN KEY \`FK_70e8cc7d149e267a41afe4e5efb\``);
        await queryRunner.query(`ALTER TABLE \`purchase_e_service\` DROP FOREIGN KEY \`FK_0605c98ff1aac1bcf2987dce392\``);
        await queryRunner.query(`ALTER TABLE \`eservice\` DROP COLUMN \`benefits\``);
        await queryRunner.query(`ALTER TABLE \`eservice\` DROP COLUMN \`price\``);
        await queryRunner.query(`ALTER TABLE \`eservice\` DROP COLUMN \`websiteUrl\``);
        await queryRunner.query(`DROP TABLE \`purchase_e_service\``);
    }

}
