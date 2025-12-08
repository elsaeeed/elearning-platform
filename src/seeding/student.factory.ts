import { Faker } from "@faker-js/faker";
import { StudentProfile } from "../entities/user/studentProfile.entity";
import { setSeederFactory } from "typeorm-extension";


export const studentFactory = setSeederFactory(StudentProfile,(faker:Faker)=>{
    const student = new StudentProfile();
    
    return student;
})