import { Entity, OneToMany } from "typeorm";
import { User } from "./user";
import { Enrollment } from "../course/enrollment";
// import { QuizAttempt } from "../quiz/quizAttempt.entity";
import { LessonAttempt } from "../lesson/lessonAttempt.entity";

@Entity()
export class Student extends User {

  @OneToMany(() => Enrollment, enrollment => enrollment.student)
  enrolledCourses: Enrollment[];

  // @OneToMany(() => QuizAttempt, quizAttempt => quizAttempt.student)
  // quizAttempts: QuizAttempt[]

  @OneToMany(() => LessonAttempt, lessonAttempt => lessonAttempt.student)
  lessonAttempts: LessonAttempt[]
}