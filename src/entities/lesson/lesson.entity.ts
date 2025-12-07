import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Chapter } from "./chapter.entity";
import { LessonAttempt } from "./lessonAttempt.entity";

@Unique(['chapter', 'number'])
@Entity()
export class Lesson {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  number: number;

  @Column()
  vedeoUrl: string;

  @Column({ nullable: true })
  content: string;

  @Column()
  courseOrder: number;

  @Column({ nullable: true })
  duration: number;

  @OneToMany(()=>LessonAttempt , attempt => attempt.lesson)
  attempts: LessonAttempt[];

  @ManyToOne(()=> Chapter, chapter => chapter.lessons)
  chapter: Chapter

  

}