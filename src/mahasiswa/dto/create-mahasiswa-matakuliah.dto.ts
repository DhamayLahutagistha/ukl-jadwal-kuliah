import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateMahasiswaMatakuliahDto {
  @IsNumber()
  @IsNotEmpty()
  mahasiswaId: number;

  @IsNumber()
  @IsNotEmpty()
  matakuliahId: number;

  @IsNumber()
  @IsNotEmpty()
  jadwalId: number;
}
