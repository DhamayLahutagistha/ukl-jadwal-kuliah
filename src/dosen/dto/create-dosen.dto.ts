import { IsNotEmpty, IsString, IsNumber, IsEnum, IsOptional } from 'class-validator';

export class CreateDosenDto {
  @IsNumber()
  @IsNotEmpty()
  nidn: number;

  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @IsNotEmpty()
  password: string; // nanti akan di-hash

  @IsString()
  @IsNotEmpty()
  nama_dosen: string;

  @IsEnum(['L', 'P'])
  jenis_kelamin: 'L' | 'P';

  @IsOptional()
  @IsString()
  alamat?: string;
}
