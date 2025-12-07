import { Type } from "class-transformer";
import { IsAlphanumeric, IsNumber, IsNumberString, IsOptional, isPositive, IsPositive, Min } from "class-validator";


export class PaginationDto {
  
  @IsOptional()
  @Type(() => Number)   
  @IsNumber()
  @Min(0) 
  skip: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  limit: number;
}