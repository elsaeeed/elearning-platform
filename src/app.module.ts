import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { StudentModule } from './student/student.module';
import dbConfig from './config/db.config';
import { InstructorModule } from './instructor/instructor.module';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
    expandVariables: true,
    load: [dbConfig]
  }),
    TypeOrmModule.forRootAsync({
      useFactory: dbConfig
    }),
    AuthModule,
    StudentModule,
    InstructorModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
