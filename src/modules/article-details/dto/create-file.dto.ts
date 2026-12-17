import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';

export class CreateArticleDetailsDto {
  @IsOptional()
  @ApiProperty({ type: 'array', items: {type: "string", format: "binary" } })
  images!: string;

  @Type(() => Number)
  @IsInt()
  @ApiProperty({default: 1 })
  article!: number;
}
