import { DataSource, DataSourceOptions } from "typeorm";
import { runSeeders, SeederOptions } from "typeorm-extension";
import dbConfig from "../config/db.config";
import { instructorFactory } from "./instructor.factory";
import { courseFactory } from "./course.factory";
import { studentFactory } from "./student.factory";
import { MainSeeder } from "./main.seeder";
import { lessonFactory } from "./lesson.factory";
import { learningItemFactory } from "./learningItem.factory";
import { quizFactory } from "./quiz.factory";


const options : DataSourceOptions & SeederOptions & {type:string} = {
    ...dbConfig(),
    factories: [instructorFactory,courseFactory,studentFactory,lessonFactory,learningItemFactory,quizFactory],
    seeds: [MainSeeder]
}

const dataSource = new DataSource(options)
dataSource.initialize().then(async () => {
  await dataSource.synchronize(true)
  await runSeeders(dataSource)
  process.exit()
}) 