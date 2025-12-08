import { BeforeInsert, Column, CreateDateColumn, Entity, JoinTable, ManyToMany, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import * as bcrypt from 'bcrypt'
import { Roles } from "src/common/Enum";
import { StudentProfile } from "./studentProfile.entity";
import { InstructorProfile } from "./instructorProfile.entity";

@Entity()
export  class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({
    type: 'enum',
    enum: Roles,
    default: Roles.STUDENT
  })
  role: Roles;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  profilePicture: string;

  @OneToOne(() => StudentProfile, (student) => student.user)
  studentProfile: StudentProfile;

  @OneToOne(() => InstructorProfile, (instructor) => instructor.user)
  instructorProfile: InstructorProfile;

  @CreateDateColumn()
  createdAt: Date;
  
  @UpdateDateColumn()
  updatedAt: Date;

  @BeforeInsert()
  async hashPassword(){
    this.password = await bcrypt.hash(this.password,8)
  }
}