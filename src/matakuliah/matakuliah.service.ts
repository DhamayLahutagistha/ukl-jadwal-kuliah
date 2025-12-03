import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMatakuliahDto } from './dto/create-matakuliah.dto';
import { UpdateMatakuliahDto } from './dto/update-matakuliah.dto';

@Injectable()
export class MatakuliahService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateMatakuliahDto) {
    return this.prisma.matakuliah.create({
      data: {
        id_matakuliah: dto.id_matakuliah,
        nama_matakuliah: dto.nama_matakuliah,
        sks: dto.sks,
        dosenId: dto.dosenId,
      },
    });
  }

  async findAll() {
    return await this.prisma.matakuliah.findMany({
      include: { dosen: true },
    });
  }

  async findOne(id: number) {
    const mk = await this.prisma.matakuliah.findUnique({
      where: { id },
      include: { dosen: true },
    });
    if (!mk) throw new NotFoundException('Matakuliah tidak ditemukan');
    return mk;
  }

  async update(id_matakuliah: number, dto: UpdateMatakuliahDto) {
    const existing = await this.prisma.matakuliah.findUnique({ where: { id_matakuliah } });
    if (!existing) throw new NotFoundException('Matakuliah tidak ditemukan');

    return this.prisma.matakuliah.update({
      where: { id_matakuliah },
      data: {
        nama_matakuliah: dto.nama_matakuliah ?? existing.nama_matakuliah,
        sks: dto.sks ?? existing.sks,
        dosenId: dto.dosenId ?? existing.dosenId,
      },
    });
  }

  async remove(id_matakuliah: number) {
    const existing = await this.prisma.matakuliah.findUnique({ where: { id_matakuliah } });
    if (!existing) throw new NotFoundException('Matakuliah tidak ditemukan');

    return this.prisma.matakuliah.delete({ where: { id_matakuliah } });
  }
}
