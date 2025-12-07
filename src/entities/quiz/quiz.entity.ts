import { Column, Entity, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Course } from "../course/course.entity";
import { Question } from "./question.entity";
import { QuizAttempt } from "./quizAttempt.entity";
import { LearningItem } from "../lesson/learningItem.entity";


// @Unique(["courseID", "number"])
@Entity()
export class Quiz {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;
  
  @Column({default: 50})
  passingScore: number;

  @OneToOne(() => LearningItem, CI => CI.quiz)
  learningItem: LearningItem

  @OneToMany(()=>Question , question => question.quiz)
  questions: Question[]

}