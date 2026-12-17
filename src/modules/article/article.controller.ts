import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Req,
} from "@nestjs/common";
import { ArticleService } from "./article.service.js";
import { CreateArticleDto } from "./dto/create-article.dto.js";
import { UpdateArticleDto } from "./dto/update-article.dto.js";
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
} from "@nestjs/swagger";
import { AuthGuards } from "../../common/guard/auth.guard.js";
import { RolesGuard } from "../../common/guard/roles.guard.js";
import { Roles } from "../../common/decorators/role.decorator.js";
import { UserRole } from "../../shared/enums/user.enum.js";
import { CreateArticleFileDto } from "./dto/create-file.dto.js";
import { diskStorage } from "multer";
import { FileInterceptor } from "@nestjs/platform-express";
import path from "path";

@Controller("article")
@ApiBearerAuth("JWT-auth")
@ApiInternalServerErrorResponse({ description: "Internal server error" })
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @Post()
  @UseGuards(AuthGuards, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.USER)
  @ApiBody({ type: CreateArticleFileDto })
  @ApiConsumes("multipart/form-data")
  @UseInterceptors(
    FileInterceptor("backgroundImage", {
      storage: diskStorage({
        destination: path.join(process.cwd(), "uploads"),
        filename: (req, file, cb) => {
          const uniqueSuffix = file.fieldname + Date.now();
          const ext = path.extname(file.originalname);
          cb(null, `${uniqueSuffix}${ext}`);
        },
      }),
    }),
  )
  create(
    @Body() createArticleDto: CreateArticleDto,
    @UploadedFile() file: Express.Multer.File,
    @Req() req: any,
  ) {
    return this.articleService.create(createArticleDto, file, req['user'].id);
  }

  @Get()
  findAll() {
    return this.articleService.findAll();
  }

  @Get(":id")
  @ApiForbiddenResponse({ description: "Article topilmadi" })
  findOne(@Param("id") id: string) {
    return this.articleService.findOne(+id);
  }

  @Patch(":id")
  @UseGuards(AuthGuards, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @ApiForbiddenResponse({ description: "Article topilmadi" })
  update(@Param("id") id: string, @Body() updateArticleDto: UpdateArticleDto) {
    return this.articleService.update(+id, updateArticleDto);
  }

  @Delete(":id")
  @UseGuards(AuthGuards, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.USER)
  @ApiForbiddenResponse({ description: "Article topilmadi" })
  remove(@Param("id") id: string) {
    return this.articleService.remove(+id);
  }
}
