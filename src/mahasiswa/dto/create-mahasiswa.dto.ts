import { IsNotEmpty, IsOptional, IsString, IsEnum } from 'class-validator';

export class CreateMahasiswaDto {
  @IsString()
  @IsNotEmpty()
  nim: string;

  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @IsNotEmpty()
  password: string; // nanti di-hash di service

  @IsString()
  @IsNotEmpty()
  nama_mahasiswa: string;

  @IsEnum(['L', 'P'])
  jenis_kelamin: 'L' | 'P';

  @IsString()
  @IsNotEmpty()
  jurusan: string;

  @IsOptional()
  @IsString()
  alamat?: string;
  
}
