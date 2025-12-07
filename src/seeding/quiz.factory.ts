import { Faker } from "@faker-js/faker";
import { Quiz } from "../entities/quiz/quiz.entity";
import { setSeederFactory } from "typeorm-extension";


export const quizFactory = setSeederFactory(Quiz,(faker:Faker)=>{
    const quiz = new Quiz();
    quiz.name = faker.lorem.words({min:1, max:4});
    quiz.number = faker.number.int({min:1, max:10});
    
    return quiz;
})