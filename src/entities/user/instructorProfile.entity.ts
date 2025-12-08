import { Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user";
import { Course } from "../course/course.entity";

@Entity()
export class InstructorProfile {

  @PrimaryGeneratedColumn()
  id: number;
  
  @OneToOne(() => User, user => user.studentProfile)
  @JoinColumn()
  user: User;

  @OneToMany(() => Course, course => course.instructor)
  courses:Course[]
}