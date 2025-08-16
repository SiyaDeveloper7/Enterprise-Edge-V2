import { MigrationInterface, QueryRunner } from "typeorm";

export class ModifiedMemberModel1743782227037 implements MigrationInterface {
    name = 'ModifiedMemberModel1743782227037'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`member\` DROP COLUMN \`employmentStatus\``);
        await queryRunner.query(`ALTER TABLE \`member\` DROP COLUMN \`occupation\``);
        await queryRunner.query(`ALTER TABLE \`member\` ADD \`membershipNumber\` varchar(255) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`member\` DROP COLUMN \`membershipNumber\``);
        await queryRunner.query(`ALTER TABLE \`member\` ADD \`occupation\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`member\` ADD \`employmentStatus\` varchar(255) NOT NULL`);
    }

}
