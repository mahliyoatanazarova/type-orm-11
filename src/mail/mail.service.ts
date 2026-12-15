import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  constructor(private readonly config: ConfigService) {}

  async sendOtp(email: string, otp: string) {
    const user = this.config.get<string>('MAIL_USER');
    const pass = this.config.get<string>('MAIL_PASS');

    // MAIL_USER/MAIL_PASS berilmagan bo'lsa (dev rejimi) kod terminalga chiqadi
    if (!user || !pass) {
      this.logger.warn(`[DEV] ${email} uchun tasdiqlash kodi: ${otp}`);
      return;
    }

    const transporter = nodemailer.createTransport({
      host: this.config.get<string>('MAIL_HOST') ?? 'smtp.gmail.com',
      port: Number(this.config.get('MAIL_PORT') ?? 465),
      secure: Number(this.config.get('MAIL_PORT') ?? 465) === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"Auth" <${user}>`,
      to: email,
      subject: 'Tasdiqlash kodi',
      text: `Sizning tasdiqlash kodingiz: ${otp}. Kod 5 daqiqa amal qiladi.`,
    });
  }
}
