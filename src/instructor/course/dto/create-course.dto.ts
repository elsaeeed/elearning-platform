import { IsBoolean, IsNumber, IsOptional, IsPositive, IsString, Length } from "class-validator";

export class CreateCourseDto {

  @IsString()
  @Length(3, 100)
  name: string;

  @IsString()
  description: string;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  price: number;

  
  @IsBoolean()
  isPaid: boolean;

  @IsBoolean()
  @IsOptional()
  isAccessLimited: boolean;

  @IsNumber()
  @IsPositive()
  instructorID : number;
}
