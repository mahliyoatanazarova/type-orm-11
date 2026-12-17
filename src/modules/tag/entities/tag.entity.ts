import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  type Relation,
} from 'typeorm';
import { BaseEntity } from '../../../database/entity/base.entity.js';
import { Auth } from '../../auth/entities/auth.entity.js';
import { Article } from '../../article/entities/article.entity.js';

@Entity({ name: 'tag' })
export class Tag extends BaseEntity {
  @Column()
  title!: string;

  // relations
  @ManyToOne(() => Auth, (auth) => auth.tags, { onDelete: 'CASCADE' })
  author!: Relation<Auth>;

  @OneToMany(() => Article, (article) => article.tag)
  article!: Relation<Article[]>;
}
