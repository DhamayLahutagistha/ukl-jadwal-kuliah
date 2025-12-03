/*
  Warnings:

  - Added the required column `jenis_kelamin` to the `MahasiswaMatakuliah` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `mahasiswamatakuliah` ADD COLUMN `jenis_kelamin` VARCHAR(1) NOT NULL;
