import { Column, Entity, JoinColumn, ManyToOne, type Relation } from 'typeorm';
import { BaseEntity } from '../../../database/entity/base.entity.js';
import { Article } from '../../article/entities/article.entity.js';

@Entity({ name: 'article_details' })
export class ArticleDetails extends BaseEntity {
  @Column()
  image!: string;

  @Column({ default: 1 })
  sortOrder!: number;

  // relations
  @ManyToOne(() => Article, (article) => article.detailImages, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'article_id' })
  article!: Relation<Article>;
}