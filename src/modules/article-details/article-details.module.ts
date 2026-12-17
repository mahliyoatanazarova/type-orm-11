import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ArticleDetailsService } from './article-details.service.js';
import { ArticleDetailsController } from './article-details.controller.js';
import { ArticleDetails } from './entities/article-details.entity.js';

import { Article } from '../article/entities/article.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([ArticleDetails, Article]),
  ],
  controllers: [ArticleDetailsController],
  providers: [ArticleDetailsService],
})
export class ArticleDetailsModule {}