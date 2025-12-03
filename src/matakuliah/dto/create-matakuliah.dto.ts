// create-matakuliah.dto.ts
import { IsString, IsNumber } from 'class-validator';

export class CreateMatakuliahDto {
  @IsNumber()
  id_matakuliah: number;

  @IsString()
  nama_matakuliah: string;

  @IsNumber()
  sks: number;

  @IsNumber()
  dosenId: number;
}
