import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import bcrypt from 'bcrypt';
import { randomInt } from 'node:crypto';
import { Repository } from 'typeorm';
import { MailService } from '../mail/mail.service.js';
import { Auth } from './entities/auth.entity.js';
import { LoginDto } from './dto/login.dto.js';
import { CreateAuthDto } from './dto/create-auth.dto.js';
import { VerifyOtpDto } from './dto/verify-otp.dto.js';
import { ResendOtpDto } from './dto/resend-otp.dto.js';

const OTP_TTL_MS = 5 * 60 * 1000;

@Injectable()
export class AuthService {
  create(createAuthDto: CreateAuthDto) {
    throw new Error('Method not implemented.');
  }
  constructor(
    @InjectRepository(Auth) private readonly authRepo: Repository<Auth>,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
  ) {}

  async register(dto: CreateAuthDto) {
    const email = dto.email.toLowerCase();

    const byEmail = await this.authRepo.findOneBy({ email });
    if (byEmail?.isVerified) throw new ConflictException('Bu email band');

    const byUsername = await this.authRepo.findOneBy({ username: dto.username });
    if (byUsername && byUsername.id !== byEmail?.id) {
      throw new ConflictException('Bu username band');
    }

    const password = await bcrypt.hash(dto.password, 10);
    const { otp, otpTime } = this.createOtp();

    const user = this.authRepo.create({
      ...(byEmail ?? {}),
      username: dto.username,
      email,
      password,
      otp,
      otpTime,
    });
    await this.authRepo.save(user);
    await this.mailService.sendOtp(email, otp);

    return { message: 'Tasdiqlash kodi emailga yuborildi' };
  }

  async verifyOtp(dto: VerifyOtpDto) {
    const user = await this.authRepo.findOneBy({ email: dto.email.toLowerCase() });
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');
    if (user.isVerified) throw new BadRequestException('Akkaunt allaqachon tasdiqlangan');

    const expired = !user.otpTime || Date.now() - user.otpTime.getTime() > OTP_TTL_MS;
    if (!user.otp || user.otp !== dto.otp || expired) {
      throw new BadRequestException("Kod noto'g'ri yoki muddati tugagan");
    }

    user.isVerified = true;
    user.otp = null;
    user.otpTime = null;
    await this.authRepo.save(user);

    return { message: 'Akkaunt tasdiqlandi, endi login qilishingiz mumkin' };
  }

  async resendOtp(dto: ResendOtpDto) {
    const user = await this.authRepo.findOneBy({ email: dto.email.toLowerCase() });
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');
    if (user.isVerified) throw new BadRequestException('Akkaunt allaqachon tasdiqlangan');

    const { otp, otpTime } = this.createOtp();
    user.otp = otp;
    user.otpTime = otpTime;
    await this.authRepo.save(user);
    await this.mailService.sendOtp(user.email, otp);

    return { message: 'Yangi kod yuborildi' };
  }

  async login(dto: LoginDto) {
    const user = await this.authRepo.findOneBy({ email: dto.email.toLowerCase() });
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException("Email yoki parol noto'g'ri");
    }
    if (!user.isVerified) {
      throw new ForbiddenException('Avval emailni tasdiqlang');
    }

    const access_token = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      access_token,
      user: { id: user.id, username: user.username, email: user.email, role: user.role },
    };
  }

  async me(id: number) {
    const user = await this.authRepo.findOneBy({ id });
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');
    return { id: user.id, username: user.username, email: user.email, role: user.role };
  }

  private createOtp() {
    return {
      otp: randomInt(100000, 1000000).toString(),
      otpTime: new Date(),
    };
  }
}
