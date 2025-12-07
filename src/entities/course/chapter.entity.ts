import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Course } from "./course.entity";
import { Lesson } from "../lesson/lesson.entity";
import { LearningItem } from "../lesson/learningItem.entity";

@Unique(["course", "number"])
@Entity()
export class Chapter {

  @PrimaryGeneratedColumn()
  id:number

  @Column()
  name:string

  @Column()
  number:number

  @ManyToOne(()=> Course, course => course.chapters)
  course: Course

  @OneToMany(()=> LearningItem, CI => CI.chapter,{cascade:true,nullable:true})
  learningItems: LearningItem[]
}
