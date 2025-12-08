import { Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user";
import { Enrollment } from "../course/enrollment";
// import { QuizAttempt } from "../quiz/quizAttempt.entity";
import { LessonAttempt } from "../lesson/lessonAttempt.entity";

@Entity()
export class StudentProfile {

  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => User, user => user.studentProfile)
  @JoinColumn()
  user: User;

  @OneToMany(() => Enrollment, enrollment => enrollment.student)
  enrolledCourses: Enrollment[];

  @OneToMany(() => LessonAttempt, lessonAttempt => lessonAttempt.student)
  lessonAttempts: LessonAttempt[]
}