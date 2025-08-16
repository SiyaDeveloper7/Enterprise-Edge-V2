import { MigrationInterface, QueryRunner } from "typeorm";

export class AlteredMemberEntityChangeMemberStatusDefault1746615011610 implements MigrationInterface {
    name = 'AlteredMemberEntityChangeMemberStatusDefault1746615011610'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`member\` CHANGE \`status\` \`status\` varchar(255) NOT NULL DEFAULT 'Invalid'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`member\` CHANGE \`status\` \`status\` varchar(255) NOT NULL DEFAULT 'Valid'`);
    }

}
