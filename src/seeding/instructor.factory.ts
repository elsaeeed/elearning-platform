import { Faker } from '@faker-js/faker/.';
import { InstructorProfile } from '../entities/user/instructorProfile.entity';
import { setSeederFactory } from 'typeorm-extension';

export const instructorFactory = setSeederFactory(
  InstructorProfile,
  (faker: Faker) => {
    const instructor = new InstructorProfile();
    
    return instructor;
  },
);
