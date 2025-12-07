import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateChapterDto } from './dto/create-chapter.dto';
import { UpdateChapterDto } from './dto/update-chapter.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Chapter } from 'src/entities/course/chapter.entity';
import { PaginationDto } from '../course/dto/pagination.dto';

@Injectable()
export class ChapterService {
  constructor(@InjectRepository(Chapter) private chapterRepo : Repository<Chapter>){}

  async add(createChapterDto: CreateChapterDto , courseId: number) {
    const lastChapter = await this.chapterRepo.findOne({
      where: { course: { id: courseId } },
      order: { number: 'DESC' },
    });
    const order = lastChapter ? lastChapter.number + 1 : 1;
    const newChapter = this.chapterRepo.create({
      ...createChapterDto,
      number: order,
      course: { id: courseId },
    });
    return this.chapterRepo.save(newChapter);
  }

  findAll(courseId: number, paginationDto: PaginationDto) {
    const chapters = this.chapterRepo.find({
      where: { course: { id: courseId } },
      order: { number: 'ASC' },
      skip: paginationDto.skip,
      take: paginationDto.limit,
    });
    if (!chapters) {
      throw new NotFoundException('No chapters found for this course');
    }
    return chapters;
  }

  findOne( id: number) {
    const chapter = this.chapterRepo.findOne({
      where: { id},
    });
    if (!chapter) {
      throw new NotFoundException('Chapter not found');
    }
    return chapter;
  }

  update(id: number, updateChapterDto: UpdateChapterDto) {
    return `This action updates a #${id} chapter`;
  }

  remove(id: number) {
    return `This action removes a #${id} chapter`;
  }
}
