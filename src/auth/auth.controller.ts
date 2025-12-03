import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDosenDto } from './dto/register-dosen.dto';
import { RegisterMahasiswaDto } from './dto/register-mahasiswa.dto';

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post('register/dosen')
  registerDosen(@Body() dto: RegisterDosenDto) {
    return this.authService.registerDosen(dto);
  }

  @Post('register/mahasiswa')
  registerMahasiswa(@Body() dto: RegisterMahasiswaDto) {
    return this.authService.registerMahasiswa(dto);
  }
}
