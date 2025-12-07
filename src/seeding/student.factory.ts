import { Faker } from "@faker-js/faker";
import { Student } from "../entities/user/student.entity";
import { setSeederFactory } from "typeorm-extension";


export const studentFactory = setSeederFactory(Student,(faker:Faker)=>{
    const student = new Student();
    student.firstName = faker.person.firstName();
    student.lastName = faker.person.lastName();
    student.email = faker.internet.email();
    student.password = 'password123';
    student.profilePicture = faker.image.avatar();

    return student;
})