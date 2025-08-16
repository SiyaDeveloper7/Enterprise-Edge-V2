import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedRelationsBetweenUserRegionSubregionAndProvince1746789672443 implements MigrationInterface {
    name = 'AddedRelationsBetweenUserRegionSubregionAndProvince1746789672443'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`incident\` DROP FOREIGN KEY \`FK_8811398460f7beea16999b2e189\``);
        await queryRunner.query(`ALTER TABLE \`user\` DROP FOREIGN KEY \`FK_9e842bb46880bd914d89d678f23\``);
        await queryRunner.query(`ALTER TABLE \`incident\` CHANGE \`municipalityId\` \`subregionId\` varchar(255) NOT NULL`);
        await queryRunner.query(`CREATE TABLE \`eservice\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`name\` varchar(255) NOT NULL, \`description\` varchar(255) NULL, \`categories\` json NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`user_eservices_eservice\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`userId\` varchar(255) NOT NULL, \`eserviceId\` varchar(255) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`supporting_document\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`name\` varchar(255) NOT NULL, \`document\` json NULL, \`indigentId\` varchar(255) NULL, \`userEservicesEserviceId\` varchar(255) NULL, \`url\` varchar(255) NULL, \`eserviceId\` varchar(36) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`house_hold_occupant\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`firstName\` varchar(255) NOT NULL, \`lastName\` varchar(255) NOT NULL, \`age\` varchar(255) NOT NULL, \`income\` varchar(255) NOT NULL, \`indigentId\` varchar(255) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`indigent\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`firstName\` varchar(255) NOT NULL, \`lastName\` varchar(255) NOT NULL, \`idNumber\` varchar(255) NOT NULL, \`subregionId\` varchar(255) NULL, \`contactNumber\` varchar(255) NOT NULL, \`maritalStatus\` varchar(255) NOT NULL, \`houseHoldHeadPensioner\` tinyint NOT NULL, \`houseHoldHeadDisabled\` tinyint NOT NULL, \`totalHouseHoldIncome\` varchar(255) NOT NULL, \`spouseFirstName\` varchar(255) NOT NULL, \`spouseLastName\` varchar(255) NOT NULL, \`spouseIdNumber\` varchar(255) NOT NULL, \`MariageType\` varchar(255) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`bill\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`title\` varchar(255) NOT NULL, \`date\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`billTypeId\` varchar(255) NOT NULL, \`amount\` int NOT NULL DEFAULT '0', \`status\` varchar(255) NOT NULL DEFAULT 'Pending', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`billing_type\` (\`id\` varchar(36) NOT NULL, \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` timestamp NULL, \`isActive\` tinyint NOT NULL DEFAULT 1, \`isDeleted\` tinyint NOT NULL DEFAULT 0, \`title\` varchar(255) NOT NULL, \`userId\` varchar(255) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`user\` DROP COLUMN \`municipalityId\``);
        await queryRunner.query(`ALTER TABLE \`user\` ADD \`subregionId\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`user\` ADD \`phoneNumber\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`province\` ADD UNIQUE INDEX \`IDX_aa290c4049a8aa685a81483389\` (\`name\`)`);
        await queryRunner.query(`ALTER TABLE \`region\` DROP FOREIGN KEY \`FK_1ed08e89275a8e6042c6524ea60\``);
        await queryRunner.query(`ALTER TABLE \`region\` DROP COLUMN \`provinceId\``);
        await queryRunner.query(`ALTER TABLE \`region\` ADD \`provinceId\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`subregion\` DROP FOREIGN KEY \`FK_526ba39263534a81453b4a770c2\``);
        await queryRunner.query(`ALTER TABLE \`subregion\` DROP COLUMN \`regionId\``);
        await queryRunner.query(`ALTER TABLE \`subregion\` ADD \`regionId\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`user_eservices_eservice\` ADD CONSTRAINT \`FK_24b90746715736c337928078aa3\` FOREIGN KEY (\`userId\`) REFERENCES \`user\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`user_eservices_eservice\` ADD CONSTRAINT \`FK_f78449c204560591e6b1076515b\` FOREIGN KEY (\`eserviceId\`) REFERENCES \`eservice\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`supporting_document\` ADD CONSTRAINT \`FK_bbfd73e99370a3943dbb1960ae7\` FOREIGN KEY (\`indigentId\`) REFERENCES \`indigent\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`supporting_document\` ADD CONSTRAINT \`FK_b182e775b81d76320f32ecee6c6\` FOREIGN KEY (\`eserviceId\`) REFERENCES \`user_eservices_eservice\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`house_hold_occupant\` ADD CONSTRAINT \`FK_3234324fc1363bd96a9355438bb\` FOREIGN KEY (\`indigentId\`) REFERENCES \`indigent\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`indigent\` ADD CONSTRAINT \`FK_a5bdaca6be4191f70856373d67c\` FOREIGN KEY (\`subregionId\`) REFERENCES \`subregion\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`region\` ADD CONSTRAINT \`FK_1ed08e89275a8e6042c6524ea60\` FOREIGN KEY (\`provinceId\`) REFERENCES \`province\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`subregion\` ADD CONSTRAINT \`FK_526ba39263534a81453b4a770c2\` FOREIGN KEY (\`regionId\`) REFERENCES \`region\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`incident\` ADD CONSTRAINT \`FK_82d7246d7bb3bf8d90b5edcd746\` FOREIGN KEY (\`subregionId\`) REFERENCES \`subregion\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`bill\` ADD CONSTRAINT \`FK_3403b22a00237d329f587edcfda\` FOREIGN KEY (\`billTypeId\`) REFERENCES \`billing_type\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`billing_type\` ADD CONSTRAINT \`FK_6d8e364b286ed481b2ed0394e90\` FOREIGN KEY (\`userId\`) REFERENCES \`user\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`user\` ADD CONSTRAINT \`FK_bbf7a1f3a22ceb3953eacc94d6b\` FOREIGN KEY (\`subregionId\`) REFERENCES \`subregion\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`user\` DROP FOREIGN KEY \`FK_bbf7a1f3a22ceb3953eacc94d6b\``);
        await queryRunner.query(`ALTER TABLE \`billing_type\` DROP FOREIGN KEY \`FK_6d8e364b286ed481b2ed0394e90\``);
        await queryRunner.query(`ALTER TABLE \`bill\` DROP FOREIGN KEY \`FK_3403b22a00237d329f587edcfda\``);
        await queryRunner.query(`ALTER TABLE \`incident\` DROP FOREIGN KEY \`FK_82d7246d7bb3bf8d90b5edcd746\``);
        await queryRunner.query(`ALTER TABLE \`subregion\` DROP FOREIGN KEY \`FK_526ba39263534a81453b4a770c2\``);
        await queryRunner.query(`ALTER TABLE \`region\` DROP FOREIGN KEY \`FK_1ed08e89275a8e6042c6524ea60\``);
        await queryRunner.query(`ALTER TABLE \`indigent\` DROP FOREIGN KEY \`FK_a5bdaca6be4191f70856373d67c\``);
        await queryRunner.query(`ALTER TABLE \`house_hold_occupant\` DROP FOREIGN KEY \`FK_3234324fc1363bd96a9355438bb\``);
        await queryRunner.query(`ALTER TABLE \`supporting_document\` DROP FOREIGN KEY \`FK_b182e775b81d76320f32ecee6c6\``);
        await queryRunner.query(`ALTER TABLE \`supporting_document\` DROP FOREIGN KEY \`FK_bbfd73e99370a3943dbb1960ae7\``);
        await queryRunner.query(`ALTER TABLE \`user_eservices_eservice\` DROP FOREIGN KEY \`FK_f78449c204560591e6b1076515b\``);
        await queryRunner.query(`ALTER TABLE \`user_eservices_eservice\` DROP FOREIGN KEY \`FK_24b90746715736c337928078aa3\``);
        await queryRunner.query(`ALTER TABLE \`subregion\` DROP COLUMN \`regionId\``);
        await queryRunner.query(`ALTER TABLE \`subregion\` ADD \`regionId\` varchar(36) NULL`);
        await queryRunner.query(`ALTER TABLE \`subregion\` ADD CONSTRAINT \`FK_526ba39263534a81453b4a770c2\` FOREIGN KEY (\`regionId\`) REFERENCES \`region\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`region\` DROP COLUMN \`provinceId\``);
        await queryRunner.query(`ALTER TABLE \`region\` ADD \`provinceId\` varchar(36) NULL`);
        await queryRunner.query(`ALTER TABLE \`region\` ADD CONSTRAINT \`FK_1ed08e89275a8e6042c6524ea60\` FOREIGN KEY (\`provinceId\`) REFERENCES \`province\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`province\` DROP INDEX \`IDX_aa290c4049a8aa685a81483389\``);
        await queryRunner.query(`ALTER TABLE \`user\` DROP COLUMN \`phoneNumber\``);
        await queryRunner.query(`ALTER TABLE \`user\` DROP COLUMN \`subregionId\``);
        await queryRunner.query(`ALTER TABLE \`user\` ADD \`municipalityId\` varchar(36) NULL`);
        await queryRunner.query(`DROP TABLE \`billing_type\``);
        await queryRunner.query(`DROP TABLE \`bill\``);
        await queryRunner.query(`DROP TABLE \`indigent\``);
        await queryRunner.query(`DROP TABLE \`house_hold_occupant\``);
        await queryRunner.query(`DROP TABLE \`supporting_document\``);
        await queryRunner.query(`DROP TABLE \`user_eservices_eservice\``);
        await queryRunner.query(`DROP TABLE \`eservice\``);
        await queryRunner.query(`ALTER TABLE \`incident\` CHANGE \`subregionId\` \`municipalityId\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`user\` ADD CONSTRAINT \`FK_9e842bb46880bd914d89d678f23\` FOREIGN KEY (\`municipalityId\`) REFERENCES \`municipality\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`incident\` ADD CONSTRAINT \`FK_8811398460f7beea16999b2e189\` FOREIGN KEY (\`municipalityId\`) REFERENCES \`municipality\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

}
