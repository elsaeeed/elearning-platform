import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Repository } from 'typeorm';
import { Course } from 'src/entities/course/course.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { PaginationDto } from './dto/pagination.dto';
import { DEFAULT_PAGE_SIZE } from 'src/common/utils/constants';

@Injectable()
export class CourseService {
  constructor(
    @InjectRepository(Course) private CourseRepo : Repository<Course>
    )
  {}
  async create(createCourseDto: CreateCourseDto) {
    return await this.CourseRepo.save(createCourseDto);
  }

  findAll(paginationDto: PaginationDto) {
    const courses = this.CourseRepo.find({
      skip: paginationDto.skip,
      take: paginationDto.limit ?? DEFAULT_PAGE_SIZE,
    });
    if(!courses){
      throw new NotFoundException('there are no courses');
    }
    return courses
  }

  async findOne(id: number) {
    const course = await this.CourseRepo.findOne({
      where:{id},
      relations:['chapters','chapters.learningItems']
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
