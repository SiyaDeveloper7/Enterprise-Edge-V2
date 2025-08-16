import { MigrationInterface, QueryRunner } from "typeorm";

export class ModifiedmemberModel1743344988568 implements MigrationInterface {
    name = 'ModifiedmemberModel1743344988568'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`member\` ADD \`wardNumber\` varchar(255) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`member\` DROP COLUMN \`wardNumber\``);
    }

}
