import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePenjadwalanDto } from './dto/create-penjadwalan.dto';
import { UpdatePenjadwalanDto } from './dto/update-penjadwalan.dto';

@Injectable()
export class PenjadwalanService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePenjadwalanDto) {

    const existing = await this.prisma.penjadwalan.findUnique({
      where: { matakuliahId: dto.matakuliahId },
    });

    if (existing) {
      throw new BadRequestException({
        status: 'error',
        message: 'Matakuliah ini sudah memiliki jadwal! (Penjadwalan 1:1)',
      });
    }

    const data = await this.prisma.penjadwalan.create({
      data: {
        jadwal: dto.jadwal,
        dosenId: dto.dosenId,
        matakuliahId: dto.matakuliahId,
      },
    });

    return {
      status: 'success',
      message: 'Jadwal berhasil dibuat.',
      data,
    };
  }

  async findAll() {
    const data = await this.prisma.penjadwalan.findMany({
      include: {
        dosen: true,
        matakuliah: true,
      },
    });

    return {
      status: 'success',
      message: 'Berhasil mengambil seluruh jadwal.',
      data,
    };
  }

  async findOne(id: number) {
    const data = await this.prisma.penjadwalan.findFirst({
      where: { id },
      include: {
        dosen: true,
        matakuliah: true,
      },
    });

    if (!data) {
      throw new NotFoundException({
        status: 'error',
        message: 'Jadwal tidak ditemukan.',
      });
    }

    return {
      status: 'success',
      message: 'Detail jadwal berhasil diambil.',
      data,
    };
  }

  async update(id: number, dto: UpdatePenjadwalanDto) {
    await this.findOne(id); // pastikan id valid

    const data = await this.prisma.penjadwalan.update({
      where: { id },
      data: dto,
    });

    return {
      status: 'success',
      message: 'Jadwal berhasil diperbarui.',
      data,
    };
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.penjadwalan.delete({ where: { id } });

    return {
      status: 'success',
      message: 'Jadwal berhasil dihapus.',
    };
  }
}
