import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateAuthDto {
  @IsString()
  @MinLength(3)
  @ApiProperty({ default: 'ali' })
  username: string;

  @IsEmail()
  @MinLength(12)
  @ApiProperty({ default: 'example@gmail.com' })
  email: string;

  @IsString()
  @MinLength(8)
  @ApiProperty({ default: 'ali123412' })
  password: string;
}

export class VerifyAuthDto {
  @IsEmail()
  @MinLength(12)
  @ApiProperty({ default: 'example@gmail.com' })
  email: string;

  @IsString()
  @ApiProperty({ default: '123456' })
  otp: string;
}

export class CreateLoginDto {
  @IsEmail()
  @MinLength(12)
  @ApiProperty({ default: 'example@gmail.com' })
  email: string;

  @IsString()
  @MinLength(8)
  @ApiProperty({ default: 'ali123412' })
  password: string;
}
