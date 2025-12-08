import { faker } from '@faker-js/faker';
import { Course } from '../entities/course/course.entity';
import { Chapter } from '../entities/course/chapter.entity';
import { InstructorProfile } from '../entities/user/instructorProfile.entity';
import { StudentProfile } from '../entities/user/studentProfile.entity';
import { Lesson } from '../entities/lesson/lesson.entity';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import './chapter.factory';
import './lesson.factory';
import './learningItem.factory'
import { LearningItem } from '../entities/lesson/learningItem.entity';
import { CourseItemType } from '../common/Enum';
import { Quiz } from '../entities/quiz/quiz.entity';

export class MainSeeder implements Seeder {
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    console.log('start seeding ...');

    console.log('seeding instructors ...');
    const instructorFactory = factoryManager.get(InstructorProfile);
    const instructors = await instructorFactory.saveMany(10);

    console.log('seeding students ...');
    const studentFactory = factoryManager.get(StudentProfile);
    const students = studentFactory.saveMany(50);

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
    
    console.log('seeding learningItems ...');
    const learningItemFactory = factoryManager.get(LearningItem);
    const learningItems : LearningItem[] = []
    console.log('seeding lessons ...');
    const lessonFactory = factoryManager.get(Lesson);
    console.log('seeding Quizes ...');
    const QuizFactory = factoryManager.get(Quiz);

    for (const course of courses) {
      // 2) random number 2–5
      const chapterCount = faker.number.int({ min: 1, max: 3 });
      
      for (let i = 1; i <= chapterCount; i++) {
        const chapter = await chapterFactory.make({
          course: course,
          number: i, // number is NOW correct
        });

        chapters.push(chapter);

      const learningItemCount = faker.number.int({ min: 2, max: 4 });

      let chapterOrder = 1
      for ( chapterOrder ; chapterOrder <= learningItemCount; chapterOrder++) {
        const learningItem = await learningItemFactory.make({
          chapter: chapter,
          type: CourseItemType.LESSON,
          lesson: await lessonFactory.save(),
          chapterOrder

        });
        learningItems.push(learningItem);
      }

      const learningItem = await learningItemFactory.make({
          chapter: chapter,
          type: CourseItemType.QUIZ,
          quiz: await QuizFactory.save(),
          chapterOrder
        });
        learningItems.push(learningItem);
      }
    }

    const chapterRepo = dataSource.getRepository(Chapter)
    await chapterRepo.save(chapters);
    
    const learningItemRepo = dataSource.getRepository(LearningItem)
    await learningItemRepo.save(learningItems);
    


    console.log('Seeding completed!');
  }
}
