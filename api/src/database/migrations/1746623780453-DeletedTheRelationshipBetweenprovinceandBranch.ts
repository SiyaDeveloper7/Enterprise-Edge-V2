import { MigrationInterface, QueryRunner } from "typeorm";

export class DeletedTheRelationshipBetweenprovinceandBranch1746623780453 implements MigrationInterface {
    name = 'DeletedTheRelationshipBetweenprovinceandBranch1746623780453'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`branch\` DROP FOREIGN KEY \`FK_379da19ce0b10220085c4fbdaef\``);
        await queryRunner.query(`ALTER TABLE \`branch\` DROP COLUMN \`provinceId\``);
        await queryRunner.query(`ALTER TABLE \`province\` DROP COLUMN \`name\``);
        await queryRunner.query(`ALTER TABLE \`province\` ADD \`name\` enum ('Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo', 'Mpumalanga', 'Northern Cape', 'North West', 'Western Cape') NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`province\` DROP COLUMN \`name\``);
        await queryRunner.query(`ALTER TABLE \`province\` ADD \`name\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`branch\` ADD \`provinceId\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`branch\` ADD CONSTRAINT \`FK_379da19ce0b10220085c4fbdaef\` FOREIGN KEY (\`provinceId\`) REFERENCES \`province\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
