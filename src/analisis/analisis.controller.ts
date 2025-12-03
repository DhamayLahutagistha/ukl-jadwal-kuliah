import { Controller, Post, Body, Get, Param, Patch, Delete } from '@nestjs/common';
import { AnalisisService } from './analisis.service';
import { AnalisisFilterDto, CreateAnalisisDto, UpdateAnalisisDto } from './dto/analisis.dto';
import { CreateLaporanDto, UpdateLaporanDto } from './dto/laporan.dto';

@Controller('analisis')
export class AnalisisController {
  constructor(private analisisService: AnalisisService) {}

  // Top matakuliah & dosen
  @Post('top-matakuliah-dosen')
  async getTopMatakuliahDosen(@Body() filterDto: AnalisisFilterDto) {
    return this.analisisService.getTopMatakuliahDosen(filterDto);
  }

  // CRUD Analisis
  @Post()
  async create(@Body() createDto: CreateAnalisisDto) {
    return this.analisisService.createAnalisis(createDto);
  }

  @Get()
  async findAll() {
    return this.analisisService.findAllAnalisis();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.analisisService.findAnalisisById(+id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateDto: UpdateAnalisisDto) {
    return this.analisisService.updateAnalisis(+id, updateDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.analisisService.deleteAnalisis(+id);
  }

  // CRUD Laporan
  @Post('laporan')
  async createLaporan(@Body() createDto: CreateLaporanDto) {
    return this.analisisService.createLaporan(createDto);
  }

  @Get('laporan')
  async findAllLaporan() {
    return this.analisisService.findAllLaporan();
  }

  @Get('laporan/:id')
  async findLaporan(@Param('id') id: string) {
    return this.analisisService.findLaporanById(+id);
  }

  @Patch('laporan/:id')
  async updateLaporan(@Param('id') id: string, @Body() updateDto: UpdateLaporanDto) {
    return this.analisisService.updateLaporan(+id, updateDto);
  }

  @Delete('laporan/:id')
  async removeLaporan(@Param('id') id: string) {
    return this.analisisService.deleteLaporan(+id);
  }
}
