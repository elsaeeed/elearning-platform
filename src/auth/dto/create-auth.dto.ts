import { EQUALS, Equals, equals, IsEmail, IsNotEmpty, IsOptional, IsString, IsStrongPassword, IsUrl, matches, MinLength } from "class-validator";

export class signupDTO {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name: string;

  @IsString()
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsString()
  @IsUrl()
  @IsOptional()
  profilePicture?: string

}
