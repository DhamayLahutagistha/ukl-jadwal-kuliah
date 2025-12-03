import { Controller, Post, Body, UseGuards, Get, Param, Patch, Delete, Put } from '@nestjs/common';
import { MatakuliahService } from './matakuliah.service';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../common/roles.decorator';
import { RolesGuard } from '../common/roles.guard';
import { CreateMatakuliahDto } from './dto/create-matakuliah.dto';
import { UpdateMatakuliahDto } from './dto/update-matakuliah.dto';

@Controller('api/matakuliah')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('Admin')
export class MatakuliahController {
  constructor(private service: MatakuliahService) {}

  @Post()
  async create(@Body() dto: CreateMatakuliahDto) {
    return this.service.create(dto);
  }

  @Get()
  async findAll() {
    return await this.service.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.service.findOne(+id);
  }

  @Put(':id_matakuliah')
  async replace(
    @Param('id_matakuliah') id_matakuliah: string,
    @Body() dto: UpdateMatakuliahDto,
  ) {
    return this.service.update(Number(id_matakuliah), dto);
  }


  @Delete(':id_matakuliah')
  async remove(@Param('id_matakuliah') id_matakuliah: string) {
    return this.service.remove(+id_matakuliah);
  }
}
