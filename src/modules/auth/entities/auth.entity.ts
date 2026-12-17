import { Column, Entity, OneToMany, type Relation } from "typeorm";
import { UserRole } from "../../../shared/enums/user.enum.js";
import { BaseEntity } from "../../../database/entity/base.entity.js";
import { Article } from "../../article/entities/article.entity.js";
import { Tag } from "../../tag/entities/tag.entity.js";

@Entity({name: "auth"})
export class Auth extends BaseEntity {
  @Column({ unique: true })
  username!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({type: "enum", enum: UserRole, default: UserRole.USER})
  role!: UserRole;

  @Column({nullable: true})
  otp?: string;

  @Column({nullable: true, type: "bigint"})
  otpTime?: number;

  @Column({default: false})
  isVerified!: boolean;

  // realtions
  @OneToMany(() => Article, (article) => article.author)
  articles!: Relation<Article[]>;

  @OneToMany(() => Tag, (tag) => tag.author)
  tags!: Relation<Tag[]>;
}
