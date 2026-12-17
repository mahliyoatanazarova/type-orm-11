import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTagDto } from './dto/create-tag.dto.js';
import { UpdateTagDto } from './dto/update-tag.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Tag } from './entities/tag.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class TagService {
  constructor(@InjectRepository(Tag) private tagRepo: Repository<Tag>) {}
  async create(createTagDto: CreateTagDto) {
    const tag = this.tagRepo.create({ ...createTagDto });
    return this.tagRepo.save(tag);
  }

  async findAll() {
    return await this.tagRepo.find();
  }

  async findOne(id: number) {
    const tag = await this.tagRepo.findOne({ where: { id } });

    if (!tag) throw new NotFoundException();
    return tag;
  }

  async update(id: number, updateTagDto: UpdateTagDto) {
    const tag = await this.tagRepo.findOne({ where: { id } });

    if (!tag) throw new NotFoundException();
    return await this.tagRepo.update(tag.id, { ...updateTagDto });
  }

  async remove(id: number) {
    const tag = await this.tagRepo.findOne({ where: { id } });

    if (!tag) throw new NotFoundException();
    const result = await this.tagRepo.delete(id);
    return result.affected! > 0 ? "Tag o'chirildi" : "O'chmadi";
  }
}
