import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateAuthDto {
  @ApiProperty()
  @IsString()
  @MinLength(3)
  @ApiProperty({ default: "mahliyo" })
  username: string;

  @ApiProperty()
  @IsEmail()
  @ApiProperty({ default: "mahliyoatanazarova341@gmail.com"})
  email: string;

  @ApiProperty()
  @IsString()
  @MinLength(8)
  @ApiProperty({ default: "12345678"})
  password: string;
}

export class VerifyAuthDto {
  @ApiProperty()
  @IsEmail()
  @ApiProperty({ default: "mahliyoatanazarova341@gmail.com"})
  email: string;

  @ApiProperty()
  @IsString()
   @ApiProperty({ default: "123456"})
  otp: string;
}

export class CreateLoginDto {
  @ApiProperty()
  @IsEmail()
  @ApiProperty({ default: "mahliyoatanazarova341@gmail.com"})
  email: string;

  @IsString()
  @MinLength(8)
  @ApiProperty({ default: "12345678"})
  password: string;
}