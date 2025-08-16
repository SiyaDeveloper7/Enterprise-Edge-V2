import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddedMemberModel1743182998658 implements MigrationInterface {
  name = 'AddedMemberModel1743182998658';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'CREATE TABLE `member` (`id` varchar(36) NOT NULL, `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, `updated_at` timestamp NULL, `isActive` tinyint NOT NULL DEFAULT 1, `isDeleted` tinyint NOT NULL DEFAULT 0, `title` varchar(255) NOT NULL, `gender` varchar(255) NOT NULL, `firstName` varchar(255) NOT NULL, `lastName` varchar(255) NOT NULL, `language` varchar(255) NOT NULL, `race` varchar(255) NOT NULL, `nationality` varchar(255) NOT NULL, `dateOfBirth` varchar(255) NOT NULL, `idNumber` varchar(255) NOT NULL, `employmentStatus` varchar(255) NOT NULL, `occupation` varchar(255) NOT NULL, `disability` tinyint NOT NULL DEFAULT 0, `emailAddress` varchar(255) NOT NULL, `votingStation` varchar(255) NOT NULL, `mobileNumber` varchar(255) NOT NULL, `municipality` varchar(255) NOT NULL, `region` varchar(255) NOT NULL, `residentialAddress` varchar(255) NOT NULL, `postalCode` varchar(255) NOT NULL, `province` varchar(255) NOT NULL, `proofOfPaymentUrl` varchar(255) NULL, `photoUrl` varchar(255) NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB',
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE `member`');
  }
}
