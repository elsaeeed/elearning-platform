import { EQUALS, Equals, equals, IsEmail, IsNotEmpty, IsString, IsStrongPassword, matches, MinLength } from "class-validator";

export class signupDTO {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name: string;

  @IsString()
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  @IsStrongPassword()
  password: string;

}
