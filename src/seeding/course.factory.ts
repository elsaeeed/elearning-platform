import { Faker } from "@faker-js/faker";
import { Course } from "../entities/course/course.entity";
import { setSeederFactory } from "typeorm-extension";

export const courseFactory = setSeederFactory(Course, (faker: Faker)=>{
    const course = new Course();
    course.name = faker.lorem.words({min:1, max:4});
    course.description = faker.lorem.paragraphs({min:2, max:5});
    course.price = +faker.commerce.price({min:0, max:500});
    course.isAccessLimited = faker.datatype.boolean();
    course.isPaid = course.price > 0 ? true : false;
    return course
})