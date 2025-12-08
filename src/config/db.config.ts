import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions";
import { InstructorProfile } from "../entities/user/instructorProfile.entity";
import { Course } from "../entities/course/course.entity";
import { Chapter } from "../entities/course/chapter.entity";
import { LearningItem } from "../entities/lesson/learningItem.entity";
import { Enrollment } from "../entities/course/enrollment";
import { Quiz } from "../entities/quiz/quiz.entity";
import { Lesson } from "../entities/lesson/lesson.entity";
import { Question } from "../entities/quiz/question.entity";
import { QuizAttempt } from "../entities/quiz/quizAttempt.entity";
import { StudentProfile } from "../entities/user/studentProfile.entity";
import { LessonAttempt } from "../entities/lesson/lessonAttempt.entity";
import { Answer } from "../entities/quiz/Answer.entity";
import { AnswerAttempt } from "../entities/quiz/questionAttempt";
import * as dotenv from 'dotenv';
dotenv.config(); // تحميل .env




export default () : PostgresConnectionOptions  => ({
  url : process.env.url,
  type: 'postgres',
  port: +(process.env.db_port as string),
  entities: [
      Course,Lesson,Chapter,Quiz,Question,
      StudentProfile,InstructorProfile,Enrollment,QuizAttempt,
      LessonAttempt,Answer,LearningItem,AnswerAttempt
    ],
  synchronize: true,
  
})