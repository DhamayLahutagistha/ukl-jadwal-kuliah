import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDosenDto } from './dto/create-dosen.dto';
import { UpdateDosenDto } from './dto/update-dosen.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class DosenService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateDosenDto) {
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    return this.prisma.dosen.create({
      data: {
        nidn: dto.nidn,
        username: dto.username,
        password: hashedPassword,
        nama_dosen: dto.nama_dosen,
        jenis_kelamin: dto.jenis_kelamin,
        alamat: dto.alamat,
      },
    });
  }

  async findAll() {
    return this.prisma.dosen.findMany({
      select: {
        id: true,
        nidn: true,
        nama_dosen: true,
        username: true,
        jenis_kelamin: true,
        alamat: true,
      },
    });
  }

  async findOne(id: number) {
    const dosen = await this.prisma.dosen.findUnique({
      where: { id },
      include: {
        matakuliah: true,
        penjadwalan: true,
      },
    });

    if (!dosen) {
      throw new NotFoundException('Dosen tidak ditemukan');
    }

    return dosen;
  }

  async update(id: number, dto: UpdateDosenDto) {
    const existing = await this.prisma.dosen.findUnique({ where: { id } });

    if (!existing) {
      throw new NotFoundException('Dosen tidak ditemukan');
    }

    let hashedPassword: string | undefined = undefined;
    if (dto.password) {
      hashedPassword = await bcrypt.hash(dto.password, 10);
    }

    return this.prisma.dosen.update({
      where: { id },
      data: {
        nidn: dto.nidn ?? undefined,
        username: dto.username ?? undefined,
        password: hashedPassword ?? undefined,
        nama_dosen: dto.nama_dosen ?? undefined,
        jenis_kelamin: dto.jenis_kelamin ?? undefined,
        alamat: dto.alamat ?? undefined,
      },
    });
  }

  async delete(id: number) {
    const existing = await this.prisma.dosen.findUnique({ where: { id } });

    if (!existing) {
      throw new NotFoundException('Dosen tidak ditemukan');
    }

    return this.prisma.dosen.delete({ where: { id } });
  }
}
