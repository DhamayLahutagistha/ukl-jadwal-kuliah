-- CreateTable
CREATE TABLE `Laporan` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `analisisId` INTEGER NOT NULL,
    `filePath` VARCHAR(191) NULL,
    `tahunAjaran` VARCHAR(191) NOT NULL,
    `semester` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Laporan` ADD CONSTRAINT `Laporan_analisisId_fkey` FOREIGN KEY (`analisisId`) REFERENCES `Analisis`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
