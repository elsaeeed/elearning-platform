import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Course } from "./course.entity";
import { CourseItemType } from "../../common/Enum";
import { Lesson } from "../lesson/lesson.entity";
import { Quiz } from "../quiz/quiz.entity";

@Unique(["course", "courseOrder"])
@Entity()
export class CourseItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  courseOrder: number;

  @Column({ type: "enum",enum: CourseItemType , default: CourseItemType.LESSON })
  type: CourseItemType;

  @OneToOne(() => Lesson, lesson => lesson.courseOrder)
  @JoinColumn({ name: 'lesson_id' })
  lesson: Lesson;

  @OneToOne(() => Quiz, quiz => quiz.courseOrder)
  @JoinColumn({ name: 'quiz_id' })
  quiz: Quiz;

  @ManyToOne(()=>Course, course => course.courseItems)
  @JoinColumn({ name: 'course_id' })
  course: Course

}