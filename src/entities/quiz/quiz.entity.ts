import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Course } from "../course/course.entity";
import { Question } from "./question.entity";
import { QuizAttempt } from "./quizAttempt.entity";


@Unique(["courseID", "number"])
@Entity()
export class Quiz {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  courseID: number;

  @Column()
  name: string;

  @Column()
  number: number;

  @Column()
  courseOrder: number;

  @Column({default: 50})
  passingScore: number;

  @ManyToOne(()=> Course, course => course.quizes)
  course : Course

  @OneToMany(()=>Question , question => question.quiz)
  questions: Question[]

  @OneToMany(()=>QuizAttempt , attempt => attempt.quiz)
  attempts: QuizAttempt[];
}