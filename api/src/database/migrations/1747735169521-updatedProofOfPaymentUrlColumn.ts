import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdatedProofOfPaymentUrlColumn1747735169521 implements MigrationInterface {
    name = 'UpdatedProofOfPaymentUrlColumn1747735169521'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`member\` DROP COLUMN \`proofOfPaymentUrl\``);
        await queryRunner.query(`ALTER TABLE \`member\` ADD \`proofOfPaymentUrl\` text NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`member\` DROP COLUMN \`proofOfPaymentUrl\``);
        await queryRunner.query(`ALTER TABLE \`member\` ADD \`proofOfPaymentUrl\` varchar(255) NULL`);
    }

}
