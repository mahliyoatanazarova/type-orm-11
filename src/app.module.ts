import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module.js';
<<<<<<< HEAD
import { AuthModule } from './modules/auth/auth.module.js';
import { ArticleModule } from './modules/article/article.module.js';
import { ArticleDetailsModule } from './modules/article-details/article-details.module.js';
import { TagModule } from './modules/tag/tag.module.js';
=======
import { AuthModule } from './auth/auth.module.js';
import { ArticleModule } from './article/article.module.js';
>>>>>>> 422fdd3e584a20a1875a47917950d1a9aedd3a91

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('DB_HOST'),
        port: 5432,
        username: 'postgres',
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_NAME'),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),
    UsersModule,
    AuthModule,
    ArticleModule,
<<<<<<< HEAD
    ArticleDetailsModule,
    TagModule,
=======
>>>>>>> 422fdd3e584a20a1875a47917950d1a9aedd3a91
  ],
})
export class AppModule {}