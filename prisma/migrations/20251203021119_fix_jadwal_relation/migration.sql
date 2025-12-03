/*
  Warnings:

  - Added the required column `jadwalId` to the `MahasiswaMatakuliah` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `mahasiswamatakuliah` ADD COLUMN `jadwalId` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `MahasiswaMatakuliah` ADD CONSTRAINT `MahasiswaMatakuliah_jadwalId_fkey` FOREIGN KEY (`jadwalId`) REFERENCES `Penjadwalan`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
