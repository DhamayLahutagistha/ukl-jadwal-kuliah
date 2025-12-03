import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  // -----------------------------------------
  // 🔐 1. HASH PASSWORD
  // -----------------------------------------
  async hashPassword(password: string): Promise<string> {
    const salt = 10;
    return bcrypt.hash(password, salt);
  }

  // -----------------------------------------
  // 🔐 2. COMPARE PASSWORD
  // -----------------------------------------
  async comparePassword(password: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(password, hashed);
  }

  // -----------------------------------------
  // 📝 3. REGISTER DOSEN
  // -----------------------------------------
  async registerDosen(dto) {
    const hashed = await this.hashPassword(dto.password);

    return await this.prisma.dosen.create({
      data: {
        nidn: Number (dto.nidn),
        username: dto.username,
        password: hashed,
        nama_dosen: dto.nama_dosen,
        jenis_kelamin: dto.jenis_kelamin,
        alamat: dto.alamat,
      },
    });
  }

  // -----------------------------------------
  // 📝 4. REGISTER MAHASISWA
  // -----------------------------------------
  async registerMahasiswa(dto) {
    const hashed = await this.hashPassword(dto.password);

    return await this.prisma.mahasiswa.create({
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
  }

  // -----------------------------------------
  // 🔐 5. LOGIN
  // -----------------------------------------
  async login(dto) {
    const user =
      (await this.prisma.dosen.findUnique({
        where: { username: dto.username },
      })) ||
      (await this.prisma.mahasiswa.findUnique({
        where: { username: dto.username },
      }));

    if (!user) throw new UnauthorizedException('Username tidak ditemukan');

    const match = await this.comparePassword(dto.password, user.password);
    if (!match) throw new UnauthorizedException('Password salah');

    const payload = {
      id: user.id,
      username: user.username,
      role: user.role,
    };

    const token = this.jwtService.sign(payload);

    return {
      status: 'success',
      message: 'Login berhasil',
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    };
  }
}
