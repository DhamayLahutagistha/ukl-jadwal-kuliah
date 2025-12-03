import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDosenDto } from './dto/register-dosen.dto';
import { RegisterMahasiswaDto } from './dto/register-mahasiswa.dto';

describe('AuthController', () => {
  let controller: AuthController;
  let service: AuthService;

  const mockAuthService = {
    login: jest.fn(),
    registerDosen: jest.fn(),
    registerMahasiswa: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call login()', async () => {
    const dto: LoginDto = { username: 'test', password: '123' };

    await controller.login(dto);

    expect(service.login).toHaveBeenCalledWith(dto);
  });

  it('should call registerDosen()', async () => {
    const dto: RegisterDosenDto = {
      nidn: 123,
      username: 'dosen1',
      password: '123',
      nama_dosen: 'Pak Budi',
      jenis_kelamin: 'L',
    };

    await controller.registerDosen(dto);

    expect(service.registerDosen).toHaveBeenCalledWith(dto);
  });

  it('should call registerMahasiswa()', async () => {
    const dto: RegisterMahasiswaDto = {
      nim: '20241001',
      username: 'mhs1',
      password: '123',
      nama_mahasiswa: 'Andi',
      jenis_kelamin: 'L',
      jurusan: 'Informatika',
    };

    await controller.registerMahasiswa(dto);

    expect(service.registerMahasiswa).toHaveBeenCalledWith(dto);
  });
});
