import { Faker } from "@faker-js/faker";
import { User } from "../entities/user/user";
import { setSeederFactory } from "typeorm-extension";


export const userFactory = setSeederFactory(User,(faker:Faker)=>{
    const user = new User();
    user.firstName = faker.person.firstName();
    user.lastName = faker.person.lastName();
    user.email = faker.internet.email();
    user.password = 'password123';
    user.profilePicture = faker.image.avatar();

    return user;
})