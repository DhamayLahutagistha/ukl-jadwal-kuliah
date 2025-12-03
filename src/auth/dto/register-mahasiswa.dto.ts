import { IsNotEmpty, IsString, IsEnum, IsOptional } from 'class-validator';

export class RegisterMahasiswaDto {
  @IsString()
  @IsNotEmpty()
  nim: string;

  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @IsNotEmpty()
  password: string;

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
