import { Module } from "@nestjs/common";
import { InstructorCourseModule } from "./course/course.module";


@Module({
  imports: [InstructorCourseModule],
  controllers: [],
  providers: [],
})
export class InstructorModule {}