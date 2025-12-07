import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { QuizAttempt } from "./quizAttempt.entity";
import { Question } from "./question.entity";
import { Answer } from "./Answer.entity";


@Entity()
export class AnswerAttempt {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => QuizAttempt, qa => qa.answerAttempts)
  quizAttempt: QuizAttempt;

  @ManyToOne(() => Question)
  question: Question;

  @ManyToOne(() => Answer)
  selectedAnswer: Answer;

  @Column({ default: false })
  isCorrect: boolean;

  @Column({ default: 0 })
  points: number;
}