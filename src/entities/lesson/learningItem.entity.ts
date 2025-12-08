import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Course } from "../course/course.entity";
import { CourseItemType } from "../../common/Enum";
import { Lesson } from "./lesson.entity";
import { Quiz } from "../quiz/quiz.entity";
import { Chapter } from "../course/chapter.entity";
import { Expose } from "class-transformer";

@Unique(["chapter", "chapterOrder"])
@Entity()
export class LearningItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  chapterOrder: number;

  @Column({ type: "enum",enum: CourseItemType , default: CourseItemType.LESSON })
  type: CourseItemType;

  @OneToOne(() => Lesson, { cascade: true, nullable: true })
  @JoinColumn()
  lesson: Lesson;

  @OneToOne(() => Quiz, { cascade: true, nullable: true })
  @JoinColumn()
  quiz: Quiz;


  @ManyToOne(()=>Chapter, chapter => chapter.learningItems)
  @JoinColumn({ name: 'chapter_id' })
  chapter: Chapter
}