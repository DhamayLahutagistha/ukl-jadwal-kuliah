import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  ForbiddenException,
} from '@nestjs/common';
import { MahasiswaService } from './mahasiswa.service';
import { CreateMahasiswaDto } from './dto/create-mahasiswa.dto';
import { UpdateMahasiswaDto } from './dto/update-mahasiswa.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';
import { CreateMahasiswaMatakuliahDto } from './dto/create-mahasiswa-matakuliah.dto';

@Controller('api/mahasiswa')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class MahasiswaController {
  constructor(private service: MahasiswaService) {}

  // ================= Mahasiswa CRUD =================
  @Post()
  @Roles('Admin')
  async create(@Request() req, @Body() dto: CreateMahasiswaDto) {
    console.log(dto);
    if (req.user.role !== 'Admin') {
      throw new ForbiddenException(
        'Akses ditolak: Hanya Admin yang dapat menambah mahasiswa.',
      );
    }
    return this.service.create(dto);
  }

  @Get()
  @Roles('Admin')
  async findAll(@Request() req) {
    if (req.user.role !== 'Admin') {
      throw new ForbiddenException(
        'Akses ditolak: Hanya Admin yang dapat melihat data mahasiswa.',
      );
    }
    return await this.service.findAll();
  }

  @Put(':nim')
  @Roles('Admin')
  async update(
    @Request() req,
    @Param('nim') nim: string,
    @Body() dto: UpdateMahasiswaDto,
  ) {
    if (req.user.role !== 'Admin') {
      throw new ForbiddenException(
        'Akses ditolak: Hanya Admin yang dapat mengubah data mahasiswa.',
      );
    }
    return this.service.update(nim, dto);
  }

  @Delete(':nim')
  @Roles('Admin')
  async remove(@Request() req, @Param('nim') nim: string) {
    if (req.user.role !== 'Admin') {
      throw new ForbiddenException(
        'Akses ditolak: Hanya Admin yang dapat menghapus mahasiswa.',
      );
    }
    return this.service.remove(nim);
  }

  // ================= Mahasiswa Pilih Matakuliah =================
  @Post('pilih-matakuliah')
  pilihMatakuliah(@Body() dto: CreateMahasiswaMatakuliahDto) {
    return this.service.pilihMatakuliah(dto);
  }

  @Post('lihat-jadwal')
  async lihatJadwal(@Body('mahasiswaId') mahasiswaId: number) {
    return this.service.lihatJadwal(Number(mahasiswaId));
  }
}
