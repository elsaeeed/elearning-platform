import { Module } from '@nestjs/common';
import { CourseService } from './course.service';
import { CourseController } from './course.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from 'src/entities/course/course.entity';
import { Lesson } from 'src/entities/lesson/lesson.entity';
import { Chapter } from 'src/entities/course/chapter.entity';
import { Quiz } from 'src/entities/quiz/quiz.entity';
import { Question } from 'src/entities/quiz/question.entity';
import { Enrollment } from 'src/entities/course/enrollment';
import { Student } from 'src/entities/user/student.entity';
import { Instructor } from 'src/entities/user/instructor.entity';
import { QuizAttempt } from 'src/entities/quiz/quizAttempt.entity';
import { LessonAttempt } from 'src/entities/lesson/lessonAttempt.entity';
import { Answer } from 'src/entities/quiz/Answer.entity';
import { LearningItem } from 'src/entities/lesson/learningItem.entity';
import { AnswerAttempt } from 'src/entities/quiz/questionAttempt';

@Module({
  imports: [TypeOrmModule.forFeature([Course])],
  controllers: [CourseController],
  providers: [CourseService],
})
export class InstructorCourseModule {}
