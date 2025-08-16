import { MigrationInterface, QueryRunner } from 'typeorm';

export class ModifiedMemberModel1743187215149 implements MigrationInterface {
  name = 'ModifiedMemberModel1743187215149';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE `member` ADD `payed` tinyint NULL');
    await queryRunner.query(
      "ALTER TABLE `member` ADD `status` varchar(255) NOT NULL DEFAULT 'Pending'",
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE `member` DROP COLUMN `status`');
    await queryRunner.query('ALTER TABLE `member` DROP COLUMN `payed`');
  }
}
