import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { ChapterService } from './chapter.service';
import { CreateChapterDto } from './dto/create-chapter.dto';
import { UpdateChapterDto } from './dto/update-chapter.dto';
import { PaginationDto } from '../course/dto/pagination.dto';

@Controller('instructor/course/:courseId/chapter')
export class ChapterController {
  constructor(private readonly chapterService: ChapterService) {}

  @Post()
  create(
    @Body() createChapterDto: CreateChapterDto,
    @Param('courseId', ParseIntPipe) courseId: number,
  ) {
    return this.chapterService.add(createChapterDto, courseId);
  }

  @Get()
  findAll(
    @Query() paginationDto: PaginationDto,
    @Param('courseId', ParseIntPipe) courseId: number,
  ) {
    return this.chapterService.findAll(courseId, paginationDto);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.chapterService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateChapterDto: UpdateChapterDto) {
    return this.chapterService.update(+id, updateChapterDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.chapterService.remove(+id);
  }
}
