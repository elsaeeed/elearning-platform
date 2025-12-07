import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Quiz } from "./quiz.entity";
import { QuestionType } from "../../common/Enum";
import { Answer } from "./Answer.entity";

@Unique(["quiz", "number"])
@Entity()
export class Question {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  number: number;

  @Column()
  text: string;

  @Column({ type: 'int', default: 1 }) // total points for question
  points: number

  @Column({ type: "enum",enum : QuestionType, default: QuestionType.MCQ }) 
  type: QuestionType;

  // redsign the question answer schema
  @OneToMany(() => Answer, answer => answer.question , { cascade: true })
  answers: Answer[];

  @ManyToOne(()=>Quiz , quiz => quiz.questions)
  quiz: Quiz
}