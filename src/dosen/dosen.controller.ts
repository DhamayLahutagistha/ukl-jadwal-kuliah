import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { DosenService } from './dosen.service';
import { CreateDosenDto } from './dto/create-dosen.dto';
import { UpdateDosenDto } from './dto/update-dosen.dto';

@Controller('api/dosen')
export class DosenController {
  constructor(private readonly dosenService: DosenService) {}

  @Post()
  create(@Body() dto: CreateDosenDto) {
    return this.dosenService.create(dto);
  }

  @Get()
  findAll() {
    return this.dosenService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.dosenService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateDosenDto) {
    return this.dosenService.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.dosenService.delete(+id);
  }
}
