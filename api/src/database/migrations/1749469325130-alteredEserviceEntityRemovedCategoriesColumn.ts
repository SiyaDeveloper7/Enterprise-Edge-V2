import { MigrationInterface, QueryRunner } from "typeorm";

export class AlteredEserviceEntityRemovedCategoriesColumn1749469325130 implements MigrationInterface {
    name = 'AlteredEserviceEntityRemovedCategoriesColumn1749469325130'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`eservice\` DROP COLUMN \`categories\``);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`eservice\` ADD \`categories\` json NOT NULL`);
    }

}
