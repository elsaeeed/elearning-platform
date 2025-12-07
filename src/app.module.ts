import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { StudentModule } from './student/student.module';
import dbConfig from './config/db.config';
import { InstructorModule } from './instructor/instructor.module';
import { LessonModule } from './lesson/lesson.module';
import { ChapterModule } from './quiz/chapter/chapter.module';
import { ChapterModule } from './chapter/chapter.module';
import { QuizModule } from './quiz/quiz.module';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
    expandVariables: true,
    load: [dbConfig]
  }),
    TypeOrmModule.forRootAsync({
      useFactory: dbConfig
    }),
    AuthModule,
    StudentModule,
    InstructorModule,
    LessonModule,
    ChapterModule,
    QuizModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
