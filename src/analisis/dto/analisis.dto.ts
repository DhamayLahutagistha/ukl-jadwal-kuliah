export class AnalisisFilterDto {
  tahun_ajaran?: string;
  semester?: number;
}

export class CreateAnalisisDto {
  namaAnalisis: string;
  deskripsi?: string;
}

export class UpdateAnalisisDto {
  namaAnalisis?: string;
  deskripsi?: string;
}
