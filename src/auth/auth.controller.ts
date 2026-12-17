import { Body, Controller, Get, HttpCode, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from './auth.guard.js';
import { AuthService } from './auth.service.js';
import { CreateAuthDto, CreateLoginDto } from './dto/create-auth.dto.js';
import { VerifyOtpDto } from './dto/verify-otp.dto.js';
import { ApiBadRequestResponse, ApiForbiddenResponse, ApiInternalServerErrorResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiUnauthorizedResponse } from '@nestjs/swagger';

@Controller('auth')
@ApiInternalServerErrorResponse({ description: "Internal server error"})
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOkResponse({ description: 'Tasdiqlash kodi emailga yuborildi' })
  create(@Body() createAuthDto: CreateAuthDto) {
    return this.authService.register(createAuthDto);
  }

  @Post('verify')
  @HttpCode(200)
  @ApiOkResponse({ description: 'Akkaunt tasdiqlandi, endi login qilishingiz mumkin'})
  @ApiBadRequestResponse({ description: "Akkaunt allaqachon tasdiqlangan"})
  @ApiBadRequestResponse({ description: "Kod noto'g'ri yoki muddati tugagan"})
   @ApiNotFoundResponse({ description: 'Foydalanuvchi topilmadi' })
  verify(@Body() verifyOtpDto: VerifyOtpDto) {
    return this.authService.verifyOtp(verifyOtpDto);
  }

  @Post('/login')
  @ApiOperation({description: "Loyihani login qismi"})
  @ApiOkResponse({ description: "Emailingiz tasdiqlandi"})
  @ApiForbiddenResponse({ description: "Avval emailni tasdiqlang" })
  @ApiUnauthorizedResponse({ description: "Email yoki parol noto'g'ri"})
  @ApiNotFoundResponse({ description: 'Foydalanuvchi topilmadi' })
  @HttpCode(200)
 login(@Body() createLoginDto: CreateLoginDto) {
  return this.authService.login(createLoginDto);
}

  @UseGuards(AuthGuard)
  @Get('me')
  me(@Req() req: { user: { sub: number } }) {
    return this.authService.me(req.user.sub);
  }
}
