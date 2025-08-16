import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatedPayment1743276096967 implements MigrationInterface {
    name = 'CreatedPayment1743276096967'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`payment\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`amount\` int NOT NULL, \`item\` varchar(255) NOT NULL, \`memberId\` varchar(255) NOT NULL, \`status\` varchar(255) NOT NULL, \`emailAddress\` varchar(255) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE \`payment\``);
    }

}
