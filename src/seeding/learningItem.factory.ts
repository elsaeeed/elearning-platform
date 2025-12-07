import { Faker } from "@faker-js/faker";
import { LearningItem } from "../entities/lesson/learningItem.entity";
import { setSeederFactory } from "typeorm-extension";

export const learningItemFactory = setSeederFactory(LearningItem,(faker:Faker)=>{
    const learningItem = new LearningItem();

    return learningItem;
})