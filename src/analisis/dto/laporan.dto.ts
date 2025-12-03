export class CreateLaporanDto {
  analisisId: number;
  filePath?: string;
  tahunAjaran: string;
  semester: number;
}

export class UpdateLaporanDto {
  filePath?: string;
  tahunAjaran?: string;
  semester?: number;
}
