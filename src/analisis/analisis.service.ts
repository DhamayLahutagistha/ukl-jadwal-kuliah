import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AnalisisFilterDto, CreateAnalisisDto, UpdateAnalisisDto } from './dto/analisis.dto';
import { CreateLaporanDto, UpdateLaporanDto } from './dto/laporan.dto';

@Injectable()
export class AnalisisService {
  constructor(private prisma: PrismaService) {}

  // =====================================================
  // Top Matakuliah & Dosen
  // =====================================================
  async getTopMatakuliahDosen(filter: AnalisisFilterDto) {
    const { tahun_ajaran, semester } = filter;

    // Top Matakuliah
    const topMatakuliah = await this.prisma.mahasiswaMatakuliah.groupBy({
      by: ['matakuliahId'],
      where: {
        ...(tahun_ajaran && { tahun_ajaran }),
        ...(semester && { semester }),
      },
      _count: { matakuliahId: true },
      orderBy: { _count: { matakuliahId: 'desc' } },
      take: 5,
    });

    const topMatakuliahDetail = await Promise.all(
      topMatakuliah.map(async (item) => {
        const matkul = await this.prisma.matakuliah.findUnique({
          where: { id: item.matakuliahId },
          include: { dosen: true },
        });
        return { ...item, matakuliah: matkul };
      }),
    );

    // Top Dosen
    const topDosenMap: Record<number, number> = {};
    for (const item of topMatakuliahDetail) {
      if (item.matakuliah?.dosenId) {
        topDosenMap[item.matakuliah.dosenId] =
          (topDosenMap[item.matakuliah.dosenId] || 0) + item._count.matakuliahId;
      }
    }

    const topDosenIds = Object.entries(topDosenMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    const topDosenDetail = await Promise.all(
      topDosenIds.map(async ([dosenId, count]) => {
        const dosen = await this.prisma.dosen.findUnique({ where: { id: Number(dosenId) } });
        return { dosen, _count: { pemilihan: count } };
      }),
    );

    return {
      topMatakuliah: topMatakuliahDetail,
      topDosen: topDosenDetail,
    };
  }

  // =====================================================
  // CRUD Analisis
  // =====================================================
  async createAnalisis(data: CreateAnalisisDto) {
    return this.prisma.analisis.create({ data });
  }

  async findAllAnalisis() {
    return this.prisma.analisis.findMany({ include: { laporan: true } });
  }

  async findAnalisisById(id: number) {
    return this.prisma.analisis.findUnique({ where: { id }, include: { laporan: true } });
  }

  async updateAnalisis(id: number, data: UpdateAnalisisDto) {
    return this.prisma.analisis.update({ where: { id }, data });
  }

  async deleteAnalisis(id: number) {
    return this.prisma.analisis.delete({ where: { id } });
  }

  // =====================================================
  // CRUD Laporan
  // =====================================================
  async createLaporan(data: CreateLaporanDto) {
    return this.prisma.laporan.create({ data });
  }

  async findAllLaporan() {
    return this.prisma.laporan.findMany({ include: { analisis: true } });
  }

  async findLaporanById(id: number) {
    return this.prisma.laporan.findUnique({ where: { id }, include: { analisis: true } });
  }

  async updateLaporan(id: number, data: UpdateLaporanDto) {
    return this.prisma.laporan.update({ where: { id }, data });
  }

  async deleteLaporan(id: number) {
    return this.prisma.laporan.delete({ where: { id } });
  }
}
