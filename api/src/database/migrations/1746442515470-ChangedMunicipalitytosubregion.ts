import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangedMunicipalitytosubregion1746442515470 implements MigrationInterface {
    name = 'ChangedMunicipalitytosubregion1746442515470'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`member\` CHANGE \`municipality\` \`subregion\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`member\` DROP COLUMN \`subregion\``);
        await queryRunner.query(`ALTER TABLE \`member\` ADD \`subregion\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`member\` CHANGE \`status\` \`status\` varchar(255) NOT NULL DEFAULT 'Invalid'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`member\` CHANGE \`status\` \`status\` varchar(255) NOT NULL DEFAULT 'Pending'`);
        await queryRunner.query(`ALTER TABLE \`member\` DROP COLUMN \`subregion\``);
        await queryRunner.query(`ALTER TABLE \`member\` ADD \`subregion\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`member\` CHANGE \`subregion\` \`municipality\` varchar(255) NOT NULL`);
    }

}
