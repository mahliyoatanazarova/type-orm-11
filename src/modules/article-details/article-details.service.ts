import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ArticleDetails } from "./entities/article-details.entity.js";
import { Repository } from "typeorm";
import { CreateArticleDetailsDto } from "./dto/create-file.dto.js";
import { Article } from "../article/entities/article.entity.js";

@Injectable()
export class ArticleDetailsService {
  constructor(
    @InjectRepository(ArticleDetails)
    private articleDetailsRepo: Repository<ArticleDetails>,
    @InjectRepository(Article)
    private articleRepo: Repository<Article>,
  ) {}

  async create(dto: CreateArticleDetailsDto, files: Express.Multer.File[]) {
    if (!files?.length) throw new BadRequestException('Rasmlar yuklanmadi');

    const article = await this.articleRepo.findOneBy({ id: dto.article });
    if (!article) throw new NotFoundException('Article topilmadi');

    const details = files.map((file, index) =>
      this.articleDetailsRepo.create({
        image: `http://localhost:4003/uploads/${file.filename}`,
        sortOrder: index + 1,
        article,
      }),
    );
    return await this.articleDetailsRepo.save(details);
  }
}
