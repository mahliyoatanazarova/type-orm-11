import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import {
  CreateAuthDto,
  CreateLoginDto,
  VerifyAuthDto,
} from './dto/create-auth.dto.js';
import {
  ApiBadRequestResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
@ApiInternalServerErrorResponse({ description: 'Internal server error' })
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOkResponse({ description: 'Tasdiqlash kod emailingizga yuborildi' })
  create(@Body() createAuthDto: CreateAuthDto) {
    return this.authService.create(createAuthDto);
  }

  @Post('verify')
  @ApiOkResponse({ description: 'Foydalanuvchi tasdiqlandi' })
  @ApiBadRequestResponse({
    description: "Parol 6 xonalik raqam bo'lishi kerak",
  })
  @ApiBadRequestResponse({ description: 'Tasdiqlash kodi topilmadi yoki xato' })
  @ApiBadRequestResponse({
    description: 'Tasdiqlash kodi eskirgan yoki topilmadi',
  })
  @ApiNotFoundResponse({ description: 'Foydalanuvchi topilmadi' })
  verify(@Body() verifyAuthDto: VerifyAuthDto) {
    return this.authService.verify(verifyAuthDto);
  }

  @Post('login')
  @ApiOperation({ description: 'Loyihani login qismi' })
  @ApiOkResponse({ description: 'Muvoffaqiyatli' })
  @ApiNotFoundResponse({ description: 'Foydalanuvchi topilmadi' })
  @ApiUnauthorizedResponse({ description: 'Emailingiz tasdiqlanmagan' })
  @ApiUnauthorizedResponse({ description: 'Parol xato' })
  login(@Body() createLoginDto: CreateLoginDto) {
    return this.authService.login(createLoginDto);
  }
}
