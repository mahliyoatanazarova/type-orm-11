import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class CreateArticleDto {
    @IsString()
    @ApiProperty({default: "Dasturlash bo'yicha"})
    title: string;

    @IsString()
    @ApiProperty({default: "Biror mavzu"})
    content: string;
}

