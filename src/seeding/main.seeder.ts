import { faker } from '@faker-js/faker';
import { Course } from '../entities/course/course.entity';
import { Chapter } from '../entities/lesson/chapter.entity';
import { Instructor } from '../entities/user/instructor.entity';
import { Student } from '../entities/user/student.entity';
import { Lesson } from '../entities/lesson/lesson.entity';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import './chapter.factory';
import './lesson.factory';

export class MainSeeder implements Seeder {
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    console.log('start seeding ...');

    const instructorFactory = factoryManager.get(Instructor);
    console.log('seeding instructors ...');

    const instructors = await instructorFactory.saveMany(10);

    console.log('seeding students ...');

    const studentFactory = factoryManager.get(Student);
    const students = await studentFactory.saveMany(50);

    console.log('seeding courses ...');

    const courseFactory = factoryManager.get(Course);
    const courses = await Promise.all(
      Array(50)
        .fill('')
        .map(async () => {
          const courses = await courseFactory.make({
            instructor: faker.helpers.arrayElement(instructors),
            chapters: [],
          });
          return courses;
        }),
    );

    const courseRepo = dataSource.getRepository(Course);
    await courseRepo.save(courses);

    console.log('seeding chapters ...');
    const chapterFactory = factoryManager.get(Chapter);
    const chapters: Chapter[] = [];
    console.log('seeding lessons ...');
    const lessonFactory = factoryManager.get(Lesson);
    const lessons : Lesson[] = []

    for (const course of courses) {
      // 2) random number 2–5
      const chapterCount = faker.number.int({ min: 2, max: 5 });
      let courseOrder = 1;

      
      for (let i = 1; i <= chapterCount; i++) {
        const chapter = await chapterFactory.make({
          course: course,
          number: i, // number is NOW correct
        });

        chapters.push(chapter);

      const lessonCount = faker.number.int({ min: 3, max: 7 });
      for (let i = 1; i <= lessonCount; i++,courseOrder++) {
        const lesson = await lessonFactory.make({
          chapter: chapter,
          number: i, 
          courseOrder
        });

        lessons.push(lesson);
    }
      }
    }

    const chapterRepo = dataSource.getRepository(Chapter)
    await chapterRepo.save(chapters);
    
    const lessonRepo = dataSource.getRepository(Lesson)
    await lessonRepo.save(lessons);
    


    console.log('Seeding completed!');
  }
}
