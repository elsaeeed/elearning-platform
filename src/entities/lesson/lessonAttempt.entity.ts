import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Student } from "../user/student.entity";
import { Lesson } from "./lesson.entity";


@Entity()
export class LessonAttempt {
  @PrimaryGeneratedColumn()
    id: number;
    
    @ManyToOne(() => Student ,student => student.lessonAttempts)
    @JoinColumn({ name: 'student_id' })
    student: Student;
  
    @ManyToOne(() => Lesson, lesson => lesson.attempts)
    @JoinColumn({ name: 'lesson_id' })
    lesson: Lesson;
  
    @CreateDateColumn()
    attemptDate: Date;

    @Column()
    score: number;
}