import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Course } from "./course.entity";
import { Student } from "../user/studentProfile.entity";


@Entity()
export class Enrollment {

  @PrimaryGeneratedColumn()
  id: number;
  
  @ManyToOne(() => Student ,student => student.enrolledCourses)
  @JoinColumn({ name: 'student_id' })
  student: Student;

  @ManyToOne(() => Course, course => course.enrollments)
  @JoinColumn({ name: 'course_id' })
  course: Course;

  @CreateDateColumn()
  enrolmentDate: Date;

  @Column({ nullable: true })
  completedDate: Date;
  
}