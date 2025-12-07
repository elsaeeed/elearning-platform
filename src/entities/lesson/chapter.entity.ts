import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Course } from "../course/course.entity";
import { Lesson } from "./lesson.entity";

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

  @OneToMany(()=> Lesson, lesson => lesson.chapter,{cascade:true,nullable:true})
  lessons: Lesson[]
}
