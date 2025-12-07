import { Entity, OneToMany } from "typeorm";
import { User } from "./user";
import { Course } from "../course/course.entity";

@Entity()
export class Instructor extends User {

  @OneToMany(() => Course, course => course.instructor)
  courses:Course[]
}