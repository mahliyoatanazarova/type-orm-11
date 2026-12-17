import { ApiProperty } from "@nestjs/swagger";
import { CreateArticleDto } from "./create-article.dto.js";

export class CreateArticleFileDto extends CreateArticleDto{
    @ApiProperty({ type: "string", format: "binary" })
    backgroundImage: string;
}