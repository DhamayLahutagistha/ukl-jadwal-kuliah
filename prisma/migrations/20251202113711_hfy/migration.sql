/*
  Warnings:

  - You are about to alter the column `nidn` on the `dosen` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Int`.

*/
-- AlterTable
ALTER TABLE `dosen` MODIFY `nidn` INTEGER NOT NULL;
