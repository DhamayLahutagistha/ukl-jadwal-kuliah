// update-matakuliah.dto.ts
import { IsString, IsNumber, IsOptional } from 'class-validator';

export class UpdateMatakuliahDto {
  @IsOptional()
  @IsString()
  nama_matakuliah?: string;

  @IsOptional()
  @IsNumber()
  sks?: number;

  @IsOptional()
  @IsNumber()
  dosenId?: number;
}
