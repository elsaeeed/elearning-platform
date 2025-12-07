import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions";
import * as dotenv from 'dotenv';
import { Instructor } from "../entities/user/instructor.entity";
import { Course } from "../entities/course/course.entity";
import { Chapter } from "../entities/lesson/chapter.entity";
import { CourseItem } from "../entities/course/courseItem.entity";
import { Enrollment } from "../entities/course/enrollment";
import { Quiz } from "../entities/quiz/quiz.entity";
import { Lesson } from "../entities/lesson/lesson.entity";
import { Question } from "../entities/quiz/question.entity";
import { QuizAttempt } from "../entities/quiz/quizAttempt.entity";
import { Student } from "../entities/user/student.entity";
import { LessonAttempt } from "../entities/lesson/lessonAttempt.entity";
import { Answer } from "../entities/quiz/Answer.entity";
import { AnswerAttempt } from "../entities/quiz/questionAttempt";
dotenv.config(); // تحميل .env




export default () : PostgresConnectionOptions  => ({
  url : process.env.url,
  type: 'postgres',
  port: +(process.env.db_port as string),
  entities: [
      Course,Lesson,Chapter,Quiz,Question,
      Student,Instructor,Enrollment,QuizAttempt,
      LessonAttempt,Answer,CourseItem,AnswerAttempt
    ],
  synchronize: true,
  
})