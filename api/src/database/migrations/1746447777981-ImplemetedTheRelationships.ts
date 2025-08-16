import { MigrationInterface, QueryRunner } from "typeorm";

export class ImplemetedTheRelationships1746447777981 implements MigrationInterface {
    name = 'ImplemetedTheRelationships1746447777981'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`region\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`name\` varchar(255) NOT NULL, \`provinceId\` varchar(36) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`subregion\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`name\` varchar(255) NOT NULL, \`regionId\` varchar(36) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`voting_district\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`name\` varchar(255) NOT NULL, \`code\` varchar(255) NOT NULL, \`wardId\` varchar(36) NULL, UNIQUE INDEX \`IDX_05d768de761017d5e3fa3be6cd\` (\`code\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`ward\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`name\` varchar(255) NOT NULL, \`subregionId\` varchar(36) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`region\` ADD CONSTRAINT \`FK_1ed08e89275a8e6042c6524ea60\` FOREIGN KEY (\`provinceId\`) REFERENCES \`province\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`subregion\` ADD CONSTRAINT \`FK_526ba39263534a81453b4a770c2\` FOREIGN KEY (\`regionId\`) REFERENCES \`region\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`voting_district\` ADD CONSTRAINT \`FK_55ec5b2423271ec77bda92c24bf\` FOREIGN KEY (\`wardId\`) REFERENCES \`ward\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`ward\` ADD CONSTRAINT \`FK_2d62fe459bf68ac21497a0f8c58\` FOREIGN KEY (\`subregionId\`) REFERENCES \`subregion\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`ward\` DROP FOREIGN KEY \`FK_2d62fe459bf68ac21497a0f8c58\``);
        await queryRunner.query(`ALTER TABLE \`voting_district\` DROP FOREIGN KEY \`FK_55ec5b2423271ec77bda92c24bf\``);
        await queryRunner.query(`ALTER TABLE \`subregion\` DROP FOREIGN KEY \`FK_526ba39263534a81453b4a770c2\``);
        await queryRunner.query(`ALTER TABLE \`region\` DROP FOREIGN KEY \`FK_1ed08e89275a8e6042c6524ea60\``);
        await queryRunner.query(`DROP TABLE \`ward\``);
        await queryRunner.query(`DROP INDEX \`IDX_05d768de761017d5e3fa3be6cd\` ON \`voting_district\``);
        await queryRunner.query(`DROP TABLE \`voting_district\``);
        await queryRunner.query(`DROP TABLE \`subregion\``);
        await queryRunner.query(`DROP TABLE \`region\``);
    }

}
