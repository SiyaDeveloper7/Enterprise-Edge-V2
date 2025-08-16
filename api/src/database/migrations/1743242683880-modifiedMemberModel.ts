import { MigrationInterface, QueryRunner } from "typeorm";

export class ModifiedMemberModel1743242683880 implements MigrationInterface {
    name = 'ModifiedMemberModel1743242683880'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`member\` DROP COLUMN \`disability\``);
        await queryRunner.query(`ALTER TABLE \`member\` ADD \`disability\` varchar(255) NOT NULL DEFAULT 0`);
        await queryRunner.query(`ALTER TABLE \`member\` DROP COLUMN \`payed\``);
        await queryRunner.query(`ALTER TABLE \`member\` ADD \`payed\` varchar(255) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`member\` DROP COLUMN \`payed\``);
        await queryRunner.query(`ALTER TABLE \`member\` ADD \`payed\` tinyint NULL`);
        await queryRunner.query(`ALTER TABLE \`member\` DROP COLUMN \`disability\``);
        await queryRunner.query(`ALTER TABLE \`member\` ADD \`disability\` tinyint NOT NULL DEFAULT '0'`);
    }

}
