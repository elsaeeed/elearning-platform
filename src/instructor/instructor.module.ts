import { Module } from "@nestjs/common";
import { InstructorCourseModule } from "./course/course.module";
import { ChapterModule } from "./chapter/chapter.module";


@Module({
  imports: [InstructorCourseModule,ChapterModule],
  controllers: [],
  providers: [],
})
export class InstructorModule {}