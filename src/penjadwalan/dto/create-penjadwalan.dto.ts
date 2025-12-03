import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreatePenjadwalanDto {
  @IsString()
  @IsNotEmpty()
  jadwal: string;  // Contoh: "Senin 08:00-10:00 Ruang A"

  @IsNumber()
  @IsNotEmpty()
  dosenId: number;

  @IsNumber()
  @IsNotEmpty()
  matakuliahId: number; // Harus unique (1 Matkul = 1 Jadwal)
}
