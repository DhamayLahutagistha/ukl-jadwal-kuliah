import { PartialType} from '@nestjs/mapped-types';
import { CreateMahasiswaDto } from './create-mahasiswa.dto';
import { IsNotEmpty, IsString } from 'class-validator';

export class UpdateMahasiswaDto extends PartialType(CreateMahasiswaDto) {

}
export class UpdateMahasiswaMatakuliahDto {
  @IsNotEmpty()
  @IsString()
    nim: string;

    @IsNotEmpty()
    @IsString()
    nama_mahasiswa: string;

    @IsNotEmpty()
    @IsString()
    jurusan: string;

    @IsNotEmpty()
    @IsString()
    jenis_kelamin: string;
    
}