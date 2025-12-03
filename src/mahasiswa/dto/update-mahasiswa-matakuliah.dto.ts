import { IsInt, IsOptional, IsString, IsNumber, IsEnum } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';
import { CreateMahasiswaMatakuliahDto } from './create-mahasiswa-matakuliah.dto';

export class UpdateMahasiswaMatakuliahDto extends PartialType(CreateMahasiswaMatakuliahDto) {
  
  @IsOptional()
  @IsInt()
  mahasiswaId?: number;

  @IsOptional()
  @IsInt()
  matakuliahId?: number;

  @IsOptional()
  @IsString()
  nim?: string;

  @IsOptional()
  @IsEnum(['L', 'P'])
  jenis_kelamin?: 'L' | 'P';

  @IsOptional()
  @IsString()
  tahun_ajaran?: string;

  @IsOptional()
  @IsInt()
  semester?: number;

  @IsOptional()
  @IsNumber()
  nilai_akhir?: number;

  @IsOptional()
  @IsInt()
  jadwalId?: number;
}
