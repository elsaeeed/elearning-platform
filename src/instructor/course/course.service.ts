import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Repository } from 'typeorm';
import { Course } from 'src/entities/course/course.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { PaginationDto } from './dto/pagination.dto';
import { DEFAULT_PAGE_SIZE } from 'src/common/utils/constants';
import { CourseItemType } from 'src/common/Enum'; 
import { Lesson } from 'src/entities/lesson/lesson.entity';
import { Quiz } from 'src/entities/quiz/quiz.entity';

@Injectable()
export class CourseService {
  constructor(
    @InjectRepository(Course) private CourseRepo : Repository<Course>,
    // @InjectRepository(Lesson) private LessonRepo : Repository<Lesson>,
    // @InjectRepository(Quiz) private quizRepo : Repository<Quiz>
    )
  {}
  async create(createCourseDto: CreateCourseDto) {
    return await this.CourseRepo.save(createCourseDto);
  }

  async findAll(paginationDto: PaginationDto) {
    const courses = await this.CourseRepo.findAndCount({
      skip: paginationDto.skip,
      take: paginationDto.limit ?? DEFAULT_PAGE_SIZE,
    });
    if(!courses.length){
      throw new NotFoundException('there are no courses');
    }
    return courses
  }

  async findOne(id: number) {
    const course = await this.CourseRepo.findOne({
      where:{id},
      relations:['chapters',
      'chapters.learningItems',
      'chapters.learningItems.lesson',
      'chapters.learningItems.quiz',
    ],
    });
    if(!course){
      throw new NotFoundException('Course not found');
    }
    return course
  }

  async update(id: number, updateCourseDto: UpdateCourseDto) {
    await this.findOne(id);
    return await this.CourseRepo.update(id, updateCourseDto);
  }

  async remove(id: number) {
    return await this.CourseRepo.delete(id);
  }
}
