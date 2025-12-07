import { Faker } from "@faker-js/faker";
import { Chapter } from "../entities/lesson/chapter.entity";
import { setSeederFactory } from "typeorm-extension";


export const chapterFactory = setSeederFactory(Chapter,(faker:Faker)=>{
    const chapter = new Chapter();
    chapter.name = faker.lorem.words({min:1, max:4});
    
    return chapter;
})