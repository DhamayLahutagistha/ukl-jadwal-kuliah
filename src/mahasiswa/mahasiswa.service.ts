import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';
import { CreateMahasiswaDto } from './dto/create-mahasiswa.dto';
import { UpdateMahasiswaDto } from './dto/update-mahasiswa.dto';
import { CreateMahasiswaMatakuliahDto } from './dto/create-mahasiswa-matakuliah.dto';
import { UpdateMahasiswaMatakuliahDto } from './dto/update-mahasiswa-matakuliah.dto';

@Injectable()
export class MahasiswaService {
  constructor(private prisma: PrismaService) {}

  // ================= Mahasiswa CRUD =================
  async create(dto: CreateMahasiswaDto) {
    const hashed = bcrypt.hashSync(dto.password, 8);

    const data = await this.prisma.mahasiswa.create({
      data: {
        nim: dto.nim,
        username: dto.username,
        password: hashed,
        nama_mahasiswa: dto.nama_mahasiswa,
        jenis_kelamin: dto.jenis_kelamin,
        jurusan: dto.jurusan,
        alamat: dto.alamat,
      },
    });

    return {
      status: 'success',
      message: 'Mahasiswa berhasil ditambahkan.',
      data,
    };
  }

  async findAll() {
    const data = await this.prisma.mahasiswa.findMany();
    return {
      status: 'success',
      message: 'Berhasil mengambil seluruh data mahasiswa.',
      data,
    };
  }

  async findOne(nim: string) {
    const data = await this.prisma.mahasiswa.findUnique({ where: { nim } });
    if (!data)
      throw new NotFoundException({
        status: 'error',
        message: 'Mahasiswa tidak ditemukan.',
      });
    return data;
  }

  async update(nim: string, dto: UpdateMahasiswaDto) {
    await this.findOne(nim);
    const hashedPass = dto.password
      ? await bcrypt.hash(dto.password, 8)
      : undefined;

    const data = await this.prisma.mahasiswa.update({
      where: { nim },
      data: { ...dto, password: hashedPass ?? undefined },
    });

    return {
      status: 'success',
      message: 'Mahasiswa berhasil diperbarui.',
      data,
    };
  }

  async remove(nim: string) {
    await this.findOne(nim);
    await this.prisma.mahasiswa.delete({ where: { nim } });
    return { status: 'success', message: 'Mahasiswa berhasil dihapus.' };
  }

  // ================= Pilih Matakuliah =================
  async pilihMatakuliah(dto: CreateMahasiswaMatakuliahDto) {
    // Ambil data mahasiswa
    const mhs = await this.prisma.mahasiswa.findUnique({
      where: { id: dto.mahasiswaId },
    });

    if (!mhs) throw new NotFoundException('Mahasiswa tidak ditemukan.');

    // Ambil jadwal
    const jadwal = await this.prisma.penjadwalan.findUnique({
      where: { id: dto.jadwalId },
    });

    if (!jadwal) throw new NotFoundException('Jadwal tidak ditemukan.');

    return this.prisma.mahasiswaMatakuliah.create({
      data: {
        mahasiswaId: dto.mahasiswaId,
        matakuliahId: dto.matakuliahId,
        jadwalId: dto.jadwalId,

        // AUTO-FILL sesuai schema
        nim: mhs.nim,
        jenis_kelamin: mhs.jenis_kelamin,

        tahun_ajaran: '2024/2025', // bisa dibuat dinamis jika perlu
        semester: 1, // default semester 1
        nilai_akhir: null,
      },
      include: {
        mahasiswa: true,
        matakuliah: true,
        jadwal: true,
      },
    });
  }

  async lihatJadwal(mahasiswaId: number) {
    return this.prisma.mahasiswaMatakuliah.findMany({
      where: {
        mahasiswaId: mahasiswaId, // atau cukup mahasiswaId
      },
      include: {
        matakuliah: true,
        jadwal: true,
      },
    });
  }
}
