import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Student } from "../user/student.entity";
import { Quiz } from "./quiz.entity";
import { AnswerAttempt } from "./questionAttempt";


@Entity()
export class QuizAttempt {
  @PrimaryGeneratedColumn()
    id: number;
    
    @ManyToOne(() => Student )
    @JoinColumn({ name: 'student_id' })
    student: Student;
  
    @ManyToOne(() => Quiz, quiz => quiz.attempts)
    @JoinColumn({ name: 'quiz_id' })
    quiz: Quiz;

    @OneToMany(() => AnswerAttempt, aa => aa.quizAttempt, { cascade: true })
    answerAttempts: AnswerAttempt[]
  
    @CreateDateColumn()
    attemptDate: Date;

    @Column()
    score: number;
}