import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { DosenModule } from './dosen/dosen.module';
import { MahasiswaModule } from './mahasiswa/mahasiswa.module';
import { MatakuliahModule } from './matakuliah/matakuliah.module';
import { PenjadwalanModule } from './penjadwalan/penjadwalan.module';
import { PrismaModule } from './prisma/prisma.module';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';
import { AnalisisModule } from './analisis/analisis.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    DosenModule,
    MahasiswaModule,
    MatakuliahModule,
    PenjadwalanModule,
    AnalisisModule,
  ],
  providers: [AppService, PrismaService],
})
export class AppModule {}
