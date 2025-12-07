import { Faker } from '@faker-js/faker/.';
import { Instructor } from '../entities/user/instructor.entity';
import { setSeederFactory } from 'typeorm-extension';

export const instructorFactory = setSeederFactory(
  Instructor,
  (faker: Faker) => {
    const instructor = new Instructor();
    instructor.firstName = faker.person.firstName();
    instructor.lastName = faker.person.lastName();
    instructor.email = faker.internet.email();
    instructor.password = 'password123';
    instructor.profilePicture = faker.image.avatar();

    return instructor;
  },
);
