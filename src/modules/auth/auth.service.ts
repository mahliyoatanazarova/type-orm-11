import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import {
  CreateAuthDto,
  CreateLoginDto,
  VerifyAuthDto,
} from './dto/create-auth.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Auth } from './entities/auth.entity.js';
import { Repository } from 'typeorm';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { MailService } from '../../mail/mail.service.js';

@Injectable()
export class AuthService {
 constructor(
  @InjectRepository(Auth) private authRepo: Repository<Auth>,
  private jwtService: JwtService,
  private mailService: MailService,
) {}
  async create(createAuthDto: CreateAuthDto) {
    const { username, email, password } = createAuthDto;

    const user = await this.authRepo.findOne({ where: { email } });

    const hash = await bcrypt.hash(password, 12);

    const otp = Array.from({ length: 6 }, () =>
      Math.floor(Math.random() * 10),
    ).join('');

    if (user?.isVerified) throw new ConflictException('Bu email band');

    if (user) {
      await this.authRepo.update(user.id, {
        username,
        password: hash,
        otp,
        otpTime: Date.now() + 120000,
      }); // One Time Password
      await this.mailService.sendOtp(email, otp);
      return 'Tasdiqlash kod emailingizga yuborildi';
    }

    const newUser = this.authRepo.create({
      username,
      email,
      password: hash,
      otp,
      otpTime: Date.now() + 120000,
    });

    await this.authRepo.save(newUser);
   await this.mailService.sendOtp(email, otp);

    return 'Tasdiqlash kod emailingizga yuborildi';
  }

  async verify(verifyAuthDto: VerifyAuthDto) {
    const { email, otp } = verifyAuthDto;

    const validation = /^\d{6}$/.test(otp);

    if (!validation)
      throw new BadRequestException("Parol 6 xonalik raqam bo'lishi kerak");

    const user = await this.authRepo.findOne({ where: { email } });

    if (!user) throw new UnauthorizedException('Foydalanuvchi topilmadi');

    if (!user.otp || user.otp !== otp)
      throw new BadRequestException('Tasdiqlash kodi topilmadi yoki xato');
    if (!user.otpTime || user.otpTime < Date.now())
      throw new BadRequestException('Tasdiqlash kodi eskirgan yoki topilmadi');

    const token = await this.jwtService.signAsync({
      email: user.email,
      id: user.id,
      role: user.role,
    });

    await this.authRepo.update(user.id, {
      otp: '',
      otpTime: 0,
      isVerified: true,
    });

    return {
      message: 'Foydalanuvchi tasdiqlandi',
      token,
    };
  }

  async login(createLoginDto: CreateLoginDto) {
    const { email, password } = createLoginDto;

    const user = await this.authRepo.findOne({ where: { email } });

    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');

    const compare = await bcrypt.compare(password, user.password);

    if (!user.isVerified) throw new UnauthorizedException('Emailingiz tasdiqlanmagan');

    if (compare) {
      const token = await this.jwtService.signAsync({
        email: user.email,
        id: user.id,
        role: user.role,
      });

      return {
        message: 'Muvoffaqiyatli',
        token,
      };
    } else {
      throw new UnauthorizedException('Parol xato');
    }
  }
}
