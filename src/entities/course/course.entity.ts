import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Chapter } from "../lesson/chapter.entity";
import { Quiz } from "../quiz/quiz.entity";
import { Enrollment } from "./enrollment";
import { Instructor } from "../user/instructor.entity";
import { CourseItem } from "./courseItem.entity";

@Entity()
export class Course {

  @PrimaryGeneratedColumn()
  id:number

  @Column()
  name:string

  @Column()
  description:string

  @Column({default:0})
  price:number

  @Column({default:false})
  isPaid: boolean

  @Column({default:false})
  isAccessLimited: boolean

  @ManyToOne(()=> Instructor, instructor => instructor.courses)
  instructor :Instructor

  @OneToMany(()=> Chapter, chapter => chapter.course,{cascade:true,nullable:true})
  @JoinColumn({ name: 'chapters' })
  chapters:Chapter[]

  @OneToMany(()=> Quiz, quiz => quiz.course,{cascade:true,nullable:true})
  quizes: Quiz[]

  @OneToMany(() => Enrollment, enrollment => enrollment.student,{cascade:true,nullable:true})
  enrollments: Enrollment[];

  @OneToMany(()=> CourseItem, courseItem => courseItem.course,{cascade:true,nullable:true})
  courseItems: CourseItem[]

}