import { Column, Entity, ManyToOne, type Relation } from 'typeorm';
import { BaseEntity } from '../../database/base.entity.js';
import { Auth } from '../../auth/entities/auth.entity.js';

@Entity({ name: 'article' })
export class Article extends BaseEntity {
  @Column()
  title!: string;

  @Column()
  content!: string;

  @Column({ nullable: true })
  backgroundImage: string;

  // relations
  @ManyToOne(() => Auth, (auth) => auth.articles, { onDelete: 'CASCADE' })
  author: Relation<Auth>;
}