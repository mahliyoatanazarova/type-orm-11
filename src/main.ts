import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from "path"

async function bootstrap() {

  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true
    }));

    const config = new DocumentBuilder()
    .setTitle("Article loyihasi")
    .setDescription("Dars uchun loyiha")
    .setVersion("1.0.0")
    .addBearerAuth({
      type: "http",
      scheme: "bearer",
      in: "header",
      bearerFormat: "JWT",
      description: "Token kiritish",
    },
    "JWT-auth")
    .build()

    const document = SwaggerModule.createDocument(app, config)
    SwaggerModule.setup("api-docs", app, document, {
      swaggerOptions: {
        persistAuthorization: true
      }
    });

<<<<<<< HEAD
    app.useStaticAssets(join(process.cwd(), 'uploads'), { prefix: '/uploads/' })
=======
    app.useStaticAssets(join(process.cwd(), 'uploads'), )
>>>>>>> 422fdd3e584a20a1875a47917950d1a9aedd3a91

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();