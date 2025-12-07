import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Chapter } from "../course/chapter.entity";
import { LessonAttempt } from "./lessonAttempt.entity";
import { LearningItem } from "./learningItem.entity";

// @Unique(['chapter', 'number'])
@Entity()
export class Lesson {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  vedeoUrl: string;

  @Column({ nullable: true })
  content: string;
  
  @Column({ nullable: true })
  duration: number;

  @OneToOne(() => LearningItem, CI => CI.lesson)
  learningItem: LearningItem;

}