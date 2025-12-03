/*
  Warnings:

  - You are about to drop the column `userId` on the `mahasiswa` table. All the data in the column will be lost.
  - You are about to drop the `user` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[username]` on the table `Dosen` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[username]` on the table `Mahasiswa` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `password` to the `Dosen` table without a default value. This is not possible if the table is not empty.
  - Added the required column `username` to the `Dosen` table without a default value. This is not possible if the table is not empty.
  - Added the required column `jurusan` to the `Mahasiswa` table without a default value. This is not possible if the table is not empty.
  - Added the required column `password` to the `Mahasiswa` table without a default value. This is not possible if the table is not empty.
  - Added the required column `username` to the `Mahasiswa` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `mahasiswa` DROP FOREIGN KEY `Mahasiswa_userId_fkey`;

-- DropIndex
DROP INDEX `Mahasiswa_userId_key` ON `mahasiswa`;

-- AlterTable
ALTER TABLE `dosen` ADD COLUMN `password` VARCHAR(191) NOT NULL,
    ADD COLUMN `role` VARCHAR(191) NOT NULL DEFAULT 'Admin',
    ADD COLUMN `username` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `mahasiswa` DROP COLUMN `userId`,
    ADD COLUMN `jurusan` VARCHAR(191) NOT NULL,
    ADD COLUMN `password` VARCHAR(191) NOT NULL,
    ADD COLUMN `role` VARCHAR(191) NOT NULL DEFAULT 'Mahasiswa',
    ADD COLUMN `username` VARCHAR(191) NOT NULL;

-- DropTable
DROP TABLE `user`;

-- CreateIndex
CREATE UNIQUE INDEX `Dosen_username_key` ON `Dosen`(`username`);

-- CreateIndex
CREATE UNIQUE INDEX `Mahasiswa_username_key` ON `Mahasiswa`(`username`);
