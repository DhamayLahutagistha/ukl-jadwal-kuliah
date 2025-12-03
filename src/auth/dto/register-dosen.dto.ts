import { Type } from 'class-transformer';
import { IsNotEmpty, IsString, IsNumber, IsEnum, IsOptional } from 'class-validator';

export class RegisterDosenDto {
  @Type(() => Number) 
  @IsNumber()
  @IsNotEmpty()
  nidn: number;

  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsString()
  @IsNotEmpty()
  nama_dosen: string;

  @IsEnum(['L', 'P'])
  jenis_kelamin: 'L' | 'P';

  @IsOptional()
  @IsString()
  alamat?: string;
}
