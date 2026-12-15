import {
  BadRequestException,
  Injectable,
  NotFoundException,
  Req
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { unlink } from "fs/promises";
import { basename, join } from "path";
import { Article } from "./entities/article.entity.js";
import { CreateArticleDto } from "./dto/create-article.dto.js";
import { UpdateArticleDto } from "./dto/update-article.dto.js";

@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(Article)
    private readonly articleRepo: Repository<Article>,
  ) {}

  async create(
    dto: CreateArticleDto,
    file: Express.Multer.File,
    userId: number,
  ): Promise<Article> {
    if (!file) throw new BadRequestException("backgroundImage yuklanmadi");

    const article = this.articleRepo.create({
      ...dto,
      backgroundImage: `http://localhost:4003/uploads/${file.filename}`,
      author: { id: userId },
    });
    return await this.articleRepo.save(article);
  }

  async findAll(): Promise<Article[]> {
    return await this.articleRepo.find();
  }

  async findOne(id: number): Promise<Article> {
    const article = await this.articleRepo.findOneBy({ id });
    if (!article) throw new NotFoundException("Article topilmadi");
    return article;
  }

  async update(id: number, dto: UpdateArticleDto): Promise<Article> {
    const article = await this.findOne(id);
    Object.assign(article, dto);
    return await this.articleRepo.save(article);
  }

  async remove(id: number) {
    const article = await this.findOne(id);
    const result = await this.articleRepo.delete(id);

    if (article.backgroundImage) {
      const fileName = basename(article.backgroundImage);
      await unlink(join(process.cwd(), "uploads", fileName)).catch(() => {});
    }

    return { message: "Article o'chirildi", affected: result.affected };
  }
}
