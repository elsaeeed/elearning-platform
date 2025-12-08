import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Chapter } from "./chapter.entity";
import { Enrollment } from "./enrollment";
import { InstructorProfile } from "../user/instructorProfile.entity";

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

  @ManyToOne(()=> InstructorProfile, instructor => instructor.courses)
  instructor :InstructorProfile

  @OneToMany(()=> Chapter, chapter => chapter.course,{cascade:true,nullable:true})
  @JoinColumn({ name: 'chapters' })
  chapters:Chapter[]

  @OneToMany(() => Enrollment, enrollment => enrollment.student,{cascade:true,nullable:true})
  enrollments: Enrollment[];
  
}