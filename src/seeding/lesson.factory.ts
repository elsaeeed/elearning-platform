import { Faker } from "@faker-js/faker";
import { Lesson } from "../entities/lesson/lesson.entity";
import { setSeederFactory } from "typeorm-extension";


export const lessonFactory = setSeederFactory(Lesson,(faker:Faker)=>{
    const lesson = new Lesson();
    lesson.name = faker.lorem.words({min:1, max:6});
    lesson.duration = faker.number.int({min:5, max:60});
    lesson.content = faker.lorem.paragraphs({min:3, max:7});
    lesson.vedeoUrl = faker.internet.url();

    return lesson;
})